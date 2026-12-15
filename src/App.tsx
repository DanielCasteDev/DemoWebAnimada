import { lazy, Suspense, useEffect, useState } from 'react';
import { Toaster, toast } from 'sonner';
import { Maximize, Minimize, Bell, ChevronDown, Warehouse, Activity, PanelRightClose, PanelRightOpen } from 'lucide-react';
import { format } from 'date-fns';
import { useWarehouse } from './store/useWarehouse';
import { num } from './constants/warehouse';
import { useSimulation } from './simulation/engine';
import OperationsPanel from './components/dashboard/OperationsPanel';

const WarehouseScene = lazy(() => import('./components/warehouse/WarehouseScene'));

export default function App() {
  const data = useWarehouse(s => s.data);
  const running = useWarehouse(s => s.running);
  const focus = useWarehouse(s => s.focus);
  const setCamera = useWarehouse(s => s.setCamera);
  const [time, setTime] = useState(new Date());
  const [fullscreen, setFullscreen] = useState(false);
  const [pulseOpen, setPulseOpen] = useState(true);
  useSimulation();

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const sync = () => setFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', sync);
    return () => {
      clearInterval(timer);
      document.removeEventListener('fullscreenchange', sync);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      toast.error('El navegador no permitió la pantalla completa.');
    }
  };

  const showNotifications = () => {
    const latest = data.movements[0];
    toast.info('Actualización del almacén', {
      description: latest
        ? `${latest.type} · ${latest.productId} · ${num(latest.quantity)} ud. Fuente: datos simulados.`
        : 'Sin movimientos recientes. Fuente: datos simulados.',
    });
  };

  return (
    <div className={`app simplified-view ${pulseOpen ? 'pulse-open' : ''}`}>
      <Toaster position="bottom-right" theme="dark" richColors closeButton />
      <div className="app-body">
        <header className="topbar">
          <div className="wordmark">It<span>One</span><small>WAREHOUSE DIGITAL TWIN</small></div>
          <span className="header-divider" />
          <button className="warehouse-switch" title="Volver a la vista general" onClick={() => setCamera('isometrica')}>
            <Warehouse size={16} />
            <span>Almacén 01 <small>Almacén General</small></span>
            <ChevronDown size={13} />
          </button>
          <div className="header-spacer" />
          <span className="live-indicator" title="Fuente actual: datos simulados">
            <i className={running ? 'live-dot' : 'paused-dot'} />{running ? 'En vivo' : 'En pausa'}
          </span>
          <div className="clock"><b>{format(time, 'HH:mm:ss')}</b><span>{format(time, 'dd.MM.yyyy')}</span></div>
          <button
            className={`pulse-toggle ${pulseOpen ? 'active' : ''}`}
            aria-label={pulseOpen ? 'Ocultar pulso operativo' : 'Mostrar pulso operativo'}
            aria-expanded={pulseOpen}
            aria-controls="operational-pulse"
            onClick={() => setPulseOpen(v => !v)}
          >
            {pulseOpen ? <PanelRightClose size={17} /> : <PanelRightOpen size={17} />}<span>Pulso</span>
          </button>
          <button className="icon-btn notifications" aria-label="Notificaciones" onClick={showNotifications}><Bell size={18} /><i /></button>
          <button className="icon-btn" aria-label={fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'} onClick={toggleFullscreen}>
            {fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
          </button>
          <span className="avatar">OB</span>
          <div className="admin-label">Observador<small>Solo lectura</small></div>
        </header>

        <main className="scene-container" aria-label="Vista tridimensional del almacén">
          <div className="viewport">
            <Suspense fallback={<div className="loading-scene"><span className="spinner" />Iniciando visualización 3D…</div>}>
              <WarehouseScene />
            </Suspense>
          </div>
          {pulseOpen && <OperationsPanel onHide={() => setPulseOpen(false)} />}
        </main>

        <section className="activity-strip" aria-label="Actividad reciente">
          <div className="activity-label">
            <Activity size={17} /><b>Actividad reciente</b>
            <span><i className="live-dot" />Tiempo real</span>
          </div>
          <div className="activity-items">
            {data.movements.slice(0, 4).map(m => (
              <button
                key={m.id}
                className="activity-card"
                title="Localizar movimiento en el almacén"
                onClick={() => focus(data.locations.some(l => l.id === m.to) ? m.to : m.from)}
              >
                <div><span className={['Salida', 'Despacho'].includes(m.type) ? 'activity-dot orange' : 'activity-dot'} /><b>{m.type}</b><time>{format(new Date(m.date), 'HH:mm:ss')}</time></div>
                <p><strong>{m.productId}</strong><span>{num(m.quantity)} ud</span></p>
                <small>{m.from} <span>→</span> {m.to}</small>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
