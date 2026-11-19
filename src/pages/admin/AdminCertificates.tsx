import React, { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, Award, ExternalLink, FileText } from 'lucide-react';
import { Button } from '../../components/Button';
import { Modal } from '../../components/Modal';
import { ConfirmDialog } from '../../components/ConfirmDialog';
import { FileUpload } from '../../components/FileUpload';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { EmptyState } from '../../components/EmptyState';
import { adminService } from '../../services/adminService';
import type { Certificate } from '../../types';

export const AdminCertificates: React.FC = () => {
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [filePath, setFilePath] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [sortOrder, setSortOrder] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Certificate | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadCertificates = async () => {
    try {
      const data = await adminService.getAllCertificates();
      setCertificates(data);
    } catch (err) {
      console.error('Erro ao carregar certificados:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadCertificates();
  }, []);

  const openCreateModal = () => {
    setEditingCert(null);
    setTitle('');
    setIssuer('');
    setIssueDate(new Date().toISOString().split('T')[0]);
    setCredentialUrl('');
    setFilePath(null);
    setDescription('');
    setSortOrder(certificates.length + 1);
    setIsModalOpen(true);
  };

  const openEditModal = (cert: Certificate) => {
    setEditingCert(cert);
    setTitle(cert.title);
    setIssuer(cert.issuer);
    setIssueDate(cert.issue_date);
    setCredentialUrl(cert.credential_url || '');
    setFilePath(cert.file_path || null);
    setDescription(cert.description || '');
    setSortOrder(cert.sort_order);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (editingCert) {
        const updated = await adminService.updateCertificate(editingCert.id, {
          title,
          issuer,
          issue_date: issueDate,
          credential_url: credentialUrl || null,
          file_path: filePath,
          description: description || null,
          sort_order: sortOrder,
        });
        setCertificates((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
      } else {
        const created = await adminService.createCertificate({
          title,
          issuer,
          issue_date: issueDate,
          credential_url: credentialUrl || null,
          file_path: filePath,
          description: description || null,
          sort_order: sortOrder,
        });
        setCertificates((prev) => [...prev, created]);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Erro ao salvar certificado:', err);
      alert('Falha ao salvar certificado.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);

    try {
      await adminService.deleteCertificate(deleteTarget.id);
      if (deleteTarget.file_path) {
        await adminService.deleteMedia(deleteTarget.file_path);
      }
      setCertificates((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err) {
      console.error('Erro ao excluir certificado:', err);
      alert('Falha ao excluir certificado.');
    } finally {
      setIsDeleting(false);
    }
  };

  if (isLoading) {
    return <LoadingSpinner message="Carregando certificados..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Certificados & Qualificações</h1>
          <p className="text-sm text-slate-400 mt-0.5">
            Gerencie diplomas, certificados técnicos e cursos de especialização.
          </p>
        </div>

        <Button onClick={openCreateModal} className="gap-1.5 shadow-md shadow-brand-500/20">
          <Plus className="w-4 h-4" />
          Novo Certificado
        </Button>
      </div>

      {certificates.length > 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-900/80 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase">
              <tr>
                <th className="px-5 py-3.5">Ordem</th>
                <th className="px-5 py-3.5">Certificação</th>
                <th className="px-5 py-3.5">Emissor</th>
                <th className="px-5 py-3.5">Data</th>
                <th className="px-5 py-3.5">Anexo / Link</th>
                <th className="px-5 py-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {certificates.map((cert) => (
                <tr key={cert.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-5 py-4 font-mono text-xs text-slate-500">#{cert.sort_order}</td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-white">{cert.title}</div>
                    {cert.description && (
                      <div className="text-xs text-slate-400 truncate max-w-xs">{cert.description}</div>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-300">{cert.issuer}</td>
                  <td className="px-5 py-4 text-xs font-mono text-slate-400">{cert.issue_date}</td>
                  <td className="px-5 py-4 space-x-2">
                    {cert.file_path && (
                      <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                        <FileText className="w-3.5 h-3.5 text-brand-400" />
                        <span>Arquivo</span>
                      </span>
                    )}
                    {cert.credential_url && (
                      <a
                        href={cert.credential_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-brand-400 hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Link</span>
                      </a>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right space-x-2">
                    <button
                      onClick={() => openEditModal(cert)}
                      className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                      title="Editar certificado"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(cert)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-colors"
                      title="Excluir certificado"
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
          title="Nenhum certificado cadastrado"
          description="Adicione suas certificações técnicas com link ou upload de comprovante."
          icon={<Award className="w-8 h-8" />}
          action={<Button onClick={openCreateModal}>Cadastrar Certificado</Button>}
        />
      )}

      {/* Modal Criar / Editar */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCert ? 'Editar Certificado' : 'Novo Certificado'}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-300">Título do Certificado *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: AWS Certified Solutions Architect"
              className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300">Instituição Emissora *</label>
              <input
                type="text"
                required
                value={issuer}
                onChange={(e) => setIssuer(e.target.value)}
                placeholder="Ex: Amazon Web Services"
                className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300">Data de Emissão *</label>
              <input
                type="date"
                required
                value={issueDate}
                onChange={(e) => setIssueDate(e.target.value)}
                className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300">URL de Validação da Credencial (opcional)</label>
            <input
              type="url"
              value={credentialUrl}
              onChange={(e) => setCredentialUrl(e.target.value)}
              placeholder="https://credly.com/..."
              className="mt-1 w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          {/* Upload de Arquivo do Certificado */}
          <FileUpload
            label="Comprovante / Arquivo do Certificado (PDF ou Imagem)"
            folder="certificates"
            currentPath={filePath}
            onUploadSuccess={setFilePath}
          />

          <div>
            <label className="block text-xs font-medium text-slate-300">Descrição / Competências (opcional)</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Breve descrição dos tópicos abordados..."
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
              {editingCert ? 'Salvar Alterações' : 'Criar Certificado'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Confirmação de Exclusão */}
      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Excluir Certificado"
        message={`Tem certeza que deseja excluir o certificado "${deleteTarget?.title}"? O arquivo do Storage vinculado também será removido.`}
        isLoading={isDeleting}
      />
    </div>
  );
};
