import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, Button, Loader, ErrorMessage, Toast, Tooltip } from '../../components';
import { useWeddingData, useToast } from '../../hooks';
import './Casal.css';

/**
 * Página de Dados do Casal
 * Exibe informações dos noivos e do casamento
 */
function Casal() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data, loading, error, refetch } = useWeddingData();
  const { toast, success, hideToast } = useToast();
  const [editing, setEditing] = useState(false);

  const handleSave = () => {
    setEditing(false);
    success('Dados salvos com sucesso!');
  };

  if (loading) {
    return <Loader text="Carregando dados do casal..." />;
  }

  if (error) {
    return <ErrorMessage onRetry={refetch} />;
  }

  const casamentos = data.casamentos || [];
  const casamento = casamentos.find(c => c.id === parseInt(id)) || data.casamento;
  const { noiva, noivo, data: dataEvento, horarioCerimonia, horarioRecepcao, local } = casamento;

  return (
    <div className="casal-page animate-fade-in">
      <header className="casal-page__header">
        <div>
          <h1>Dados do Casal</h1>
          <p className="casal-page__subtitle">Informações dos noivos e do evento</p>
        </div>
        <div className="casal-page__actions">
          <Tooltip content="Voltar para o dashboard">
            <Button variant="ghost" size="small" onClick={() => navigate(`/casamento/${id}`)}>
              ← Voltar
            </Button>
          </Tooltip>
          <Tooltip content={editing ? 'Salvar alterações' : 'Editar informações'}>
            <Button 
              variant={editing ? 'success' : 'primary'} 
              size="small"
              onClick={editing ? handleSave : () => setEditing(true)}
            >
              {editing ? '✓ Salvar' : '✎ Editar'}
            </Button>
          </Tooltip>
        </div>
      </header>

      <div className="casal-page__grid">
        {/* Card da Noiva */}
        <Card 
          title="Noiva" 
          icon="👰" 
          variant="primary"
        >
          <div className="person-info">
            <div className="person-info__field">
              <label>Nome Completo</label>
              {editing ? (
                <input type="text" defaultValue={noiva.nome} />
              ) : (
                <p>{noiva.nome}</p>
              )}
            </div>
            <div className="person-info__field">
              <label>Celular</label>
              {editing ? (
                <input type="tel" defaultValue={noiva.celular} />
              ) : (
                <p>{noiva.celular}</p>
              )}
            </div>
            <div className="person-info__field">
              <label>E-mail</label>
              {editing ? (
                <input type="email" defaultValue={noiva.email} />
              ) : (
                <p>{noiva.email}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Card do Noivo */}
        <Card 
          title="Noivo" 
          icon="🤵" 
          variant="secondary"
        >
          <div className="person-info">
            <div className="person-info__field">
              <label>Nome Completo</label>
              {editing ? (
                <input type="text" defaultValue={noivo.nome} />
              ) : (
                <p>{noivo.nome}</p>
              )}
            </div>
            <div className="person-info__field">
              <label>Celular</label>
              {editing ? (
                <input type="tel" defaultValue={noivo.celular} />
              ) : (
                <p>{noivo.celular}</p>
              )}
            </div>
            <div className="person-info__field">
              <label>E-mail</label>
              {editing ? (
                <input type="email" defaultValue={noivo.email} />
              ) : (
                <p>{noivo.email}</p>
              )}
            </div>
          </div>
        </Card>

        {/* Card do Evento */}
        <Card 
          title="Evento" 
          icon="📅"
          className="casal-page__event-card"
        >
          <div className="event-info">
            <div className="event-info__row">
              <div className="event-info__field">
                <label>Data do Casamento</label>
                {editing ? (
                  <input type="date" defaultValue={dataEvento} />
                ) : (
                  <p>{new Date(dataEvento).toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric'
                  })}</p>
                )}
              </div>
            </div>
            <div className="event-info__row event-info__row--times">
              <div className="event-info__field">
                <label>Horário Cerimônia</label>
                {editing ? (
                  <input type="time" defaultValue={horarioCerimonia} />
                ) : (
                  <p className="time-display">{horarioCerimonia}</p>
                )}
              </div>
              <div className="event-info__field">
                <label>Horário Recepção</label>
                {editing ? (
                  <input type="time" defaultValue={horarioRecepcao} />
                ) : (
                  <p className="time-display">{horarioRecepcao}</p>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Card do Local */}
        <Card 
          title="Local" 
          icon="📍"
          className="casal-page__location-card"
        >
          <div className="location-info">
            <div className="location-info__field">
              <label>Nome do Espaço</label>
              {editing ? (
                <input type="text" defaultValue={local.nome} />
              ) : (
                <p className="location-name">{local.nome}</p>
              )}
            </div>
            <div className="location-info__field">
              <label>Endereço</label>
              {editing ? (
                <input type="text" defaultValue={local.endereco} />
              ) : (
                <p>{local.endereco}</p>
              )}
            </div>
            <div className="location-info__row">
              <div className="location-info__field">
                <label>Cidade</label>
                {editing ? (
                  <input type="text" defaultValue={local.cidade} />
                ) : (
                  <p>{local.cidade}</p>
                )}
              </div>
              <div className="location-info__field">
                <label>CEP</label>
                {editing ? (
                  <input type="text" defaultValue={local.cep} />
                ) : (
                  <p>{local.cep}</p>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Toast 
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </div>
  );
}

export default Casal;
