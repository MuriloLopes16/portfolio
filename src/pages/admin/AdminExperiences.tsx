import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Briefcase } from 'lucide-react';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { EmptyState } from '../../components/EmptyState';
import { adminService } from '../../services/adminService';
import type { Experience } from '../../types';

export const AdminExperiences: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);

  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isCurrent, setIsCurrent] = useState(false);
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Experience | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadExperiences = async () => {
    try {
      const data = await adminService.getAllExperiences();
      setExperiences(data);
    } catch (err) {
      console.error('Erro ao carregar experiências:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadExperiences();
  }, []);

  const openCreateModal = () => {
    setEditingExp(null);
    setCompany('');
    setRole('');
    setStartDate(new Date().toISOString().split('T')[0]);
    setEndDate('');
    setIsCurrent(true);
    setDescription('');
    setSortOrder(experiences.length + 1);
    setIsModalOpen(true);
  };

  const openEditModal = (exp: Experience) => {
    setEditingExp(exp);
    setCompany(exp.company);
    setRole(exp.role);
    setStartDate(exp.start_date);
    setEndDate(exp.end_date || '');
    setIsCurrent(exp.is_current);
    setDescription(exp.description);
    setSortOrder(exp.sort_order);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (editingExp) {
        const updated = await adminService.updateExperience(editingExp.id, {
          company,
          role,
          start_date: startDate,
          end_date: isCurrent ? null : endDate || null,
          is_current: isCurrent,
          description,
          sort_order: sortOrder,
        });
        setExperiences((prev) => prev.map((e) => (e.id === updated.id ? updated : e)));
      } else {
        const created = await adminService.createExperience({
          company,
          role,
          start_date: startDate,
          end_date: isCurrent ? null : endDate || null,
          is_current: isCurrent,
          description,
          sort_order: sortOrder,
        });
        setExperiences((prev) => [...prev, created]);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Erro ao salvar experiência:', err);
      alert('Falha ao salvar experiência.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);

    try {
      await adminService.deleteExperience(deleteTarget.id);
      setExperiences((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      console.error('Erro ao excluir experiência:', err);
      alert('Falha ao excluir experiência.');
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Carregando histórico de experiências..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Experiência Profissional</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Cadastre empresas, cargos, conquistas e períodos de atuação.
          </p>
        </div>

        <Button onClick={openCreateModal} className="gap-1.5 shadow-md shadow-brand-500/20">
          <Plus className="w-4 h-4" />
          Nova Experiência
        </Button>
      </div>

      {experiences.length > 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase">
              <tr>
                <th className="px-5 py-3.5">Ordem</th>
                <th className="px-5 py-3.5">Cargo</th>
                <th className="px-5 py-3.5">Empresa</th>
                <th className="px-5 py-3.5">Período</th>
                <th className="px-5 py-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {experiences.map((exp) => (
                <tr key={exp.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-slate-500">#{exp.sort_order}</td>
                  <td className="px-5 py-4 font-semibold text-white">{exp.role}</td>
                  <td className="px-5 py-4 text-slate-300">{exp.company}</td>
                  <td className="px-5 py-4 text-xs font-mono text-slate-400">
                    {exp.start_date} até {exp.is_current ? 'Atual' : exp.end_date}
                  </td>
                  <td className="px-5 py-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(exp)}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      title="Editar experiência"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(exp)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
                      title="Excluir experiência"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          title="Nenhuma experiência cadastrada"
          description="Adicione suas experiências profissionais e empresas onde trabalhou."
          icon={<Briefcase className="w-8 h-8" />}
          action={<Button onClick={openCreateModal}>Cadastrar Experiência</Button>}
        />
      )}

      {/* Modal Criar / Editar */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingExp ? 'Editar Experiência' : 'Nova Experiência'}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300">Empresa *</label>
              <input
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ex: Google, Microsoft, Tech Corp"
                className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Cargo / Função *</label>
              <input
                type="text"
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Ex: Engenheiro de Software Sênior"
                className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300">Data de Início *</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Data de Término</label>
              <input
                type="date"
                disabled={isCurrent}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_current"
              checked={isCurrent}
              onChange={(e) => setIsCurrent(e.target.checked)}
              className="rounded bg-slate-950 border-slate-700 text-brand-500 focus:ring-brand-500"
            />
            <label htmlFor="is_current" className="text-xs font-medium text-slate-300 cursor-pointer">
              Trabalho atualmente nesta empresa
            </label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Descrição das Atividades *</label>
            <textarea
              required
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descreva suas principais responsabilidades, projetos entregues e impacto gerado..."
              className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">Ordem de Exibição</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(parseInt(e.target.value, 10) || 0)}
              className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <Button variant="outline" size="sm" type="button" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button size="sm" type="submit" isLoading={isSubmitting}>
              {editingExp ? 'Salvar Alterações' : 'Criar Experiência'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Confirmação de Exclusão */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Excluir Experiência"
        message={`Tem certeza que deseja excluir a experiência na empresa "${deleteTarget?.company}"?`}
        isLoading={isDeleting}
      />
    </div>
  );
};
