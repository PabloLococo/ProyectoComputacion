import '../styles/home.css';
import { useEffect, useState } from "react"
import { getAllDiscos, getAllMemorias, getAllMotherboards, addPC } from '../services/api';
import Header from '../componets/Header';
import EditModal from '../componets/editModal';
import { updateDisco,updateMemoria,updateMotherboard } from '../services/api';
import { useAuth } from '../context/AuthContext';
const Home = () => {

  const [pc, setPc] = useState({})
  const [discos, setDiscos] = useState([])
  const [memorias, setMemorias] = useState([])
  const [motherboards, setMotherboards] = useState([])
  const [seleccion, setSeleccion] = useState({
    Motherboard: null,
    Memoria: null,
    Disco: null
  });
  const [modoEdicion, setModoEdicion] = useState(false);
  const [itemEditando, setItemEditando] = useState(null);
  const [catEditando, setCatEditando] = useState('');
  const { user, loading } = useAuth(); 

  const fechingData = async () => {
    try {
      const discos = await getAllDiscos()
      const memorias = await getAllMemorias()
      const motherboards = await getAllMotherboards()
      setDiscos(discos)
      setMemorias(memorias)
      setMotherboards(motherboards)
    } catch (error) {
      console.log(error.message)
    }
  }

  useEffect(() => {
    fechingData()
  }, [])


  // Función para seleccionar un item
  const seleccionarItem = (categoria, producto) => {
    setSeleccion({ ...seleccion, [categoria]: producto });
    console.log(seleccion)
  };

  const handleComprar = async () => {
    if (seleccion.Motherboard && seleccion.Memoria && seleccion.Disco) {
      const pc = await addPC(seleccion)
      console.log(pc)
      alert(`Compra exitosa: \nMB: ${seleccion.Motherboard.modelo} \nRAM: ${seleccion.Memoria.modelo} \nDisco: ${seleccion.Disco.modelo}`);
    } else {
      alert("Por favor selecciona uno de cada categoría.");
    }
  };

  const abrirEdicion = (item, categoria) => {
    setItemEditando(item);
    setCatEditando(categoria);
  };

  const guardarCambios = async (categoria, itemActualizado) => {
    try {
      // 1. Identificar qué API llamar según la categoría
      switch (categoria) {
        case 'Motherboard':
          // Llamada a la API (Backend)
          await updateMotherboard(itemActualizado._id, itemActualizado);
          
          // Actualizar Estado Visual (Frontend)
          setMotherboards(prev => prev.map(m => m._id === itemActualizado._id ? itemActualizado : m));
          
          // Si estaba seleccionado, actualizar también la selección
          if (seleccion.Motherboard?._id === itemActualizado._id) {
            setSeleccion(prev => ({ ...prev, Motherboard: itemActualizado }));
          }
          break;

        case 'Memoria':
          await updateMemoria(itemActualizado._id, itemActualizado);
          
          setMemorias(prev => prev.map(m => m._id === itemActualizado._id ? itemActualizado : m));
          if (seleccion.Memoria?._id === itemActualizado._id) {
            setSeleccion(prev => ({ ...prev, Memoria: itemActualizado }));
          }
          break;

        case 'Disco':
          await updateDisco(itemActualizado._id, itemActualizado);
          
          setDiscos(prev => prev.map(d => d._id === itemActualizado._id ? itemActualizado : d));
          if (seleccion.Disco?._id === itemActualizado._id) {
            setSeleccion(prev => ({ ...prev, Disco: itemActualizado }));
          }
          break;

        default:
          console.error("Categoría desconocida:", categoria);
          return; // Salimos si no hay categoría válida
      }

      // 2. Cerrar el modal solo si todo salió bien
      setItemEditando(null); 
      alert(`${categoria} actualizada correctamente`);

    } catch (error) {
      console.error("Error al guardar:", error);
      alert("Hubo un error al guardar los cambios en la base de datos.");
    }
  };

  if (loading) return <div>Cargando...</div>;

  // Componente auxiliar para renderizar cada tarjeta
const Card = ({ item, categoria, actualSelected }) => {
    // Verificamos por _id y que actualSelected no sea null
    const isSelected = actualSelected && actualSelected._id === item._id;

    return (
      <div 
        className={`card ${isSelected ? 'selected' : ''}`} 
        onClick={() => seleccionarItem(categoria, item)}
      >
        <h4>{item.marca} {item.modelo}</h4>
        
        {/* Renderizado condicional según categoría */}
        {categoria === 'Motherboard' && <p>Socket: {item.socket} | Max: {item.max_frecuencia}MHz</p>}
        {categoria === 'Memoria' && <p>{item.capacidad_gb}GB | {item.frecuencia}MHz</p>}
        {categoria === 'Disco' && <p>{item.tipo} | {item.capacidad_gb}GB</p>}

        {/* Botón de Editar (Solo visible en modo edición) */}
        {modoEdicion && (
          <button 
            className="btn-edit-item"
            onClick={(e) => {
              e.stopPropagation(); // Evita que el click seleccione la tarjeta
              abrirEdicion(item, categoria);
            }}
          >
            ✏️
          </button>
        )}
      </div>
    );
  };

  return (
    <>
      <div className="home-container">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h1>Arma tu PC</h1>
          {user && <button 
            className={`btn-toggle-edit ${modoEdicion ? 'active' : ''}`}
            onClick={() => setModoEdicion(!modoEdicion)}
          >
            {modoEdicion ? 'Terminar Edición' : 'Modo Editar'}
          </button>}
        </div>

        {/* SECCIÓN 1: MOTHERBOARDS */}
        <h3>1. Elige tu Motherboard</h3>
        <div className="grid">
          {motherboards.map(m => (
            <Card 
              key={m._id} 
              item={m} 
              categoria="Motherboard" 
              actualSelected={seleccion.Motherboard} 
            />
          ))}
        </div>

        {/* SECCIÓN 2: MEMORIAS */}
        <h3>2. Elige tu Memoria RAM</h3>
        <div className="grid">
          {memorias.map(r => (
            <Card 
              key={r._id} 
              item={r} 
              categoria="Memoria" 
              actualSelected={seleccion.Memoria} 
            />
          ))}
        </div>

        {/* SECCIÓN 3: DISCOS */}
        <h3>3. Elige tu Disco</h3>
        <div className="grid">
          {discos.map(d => (
            <Card 
              key={d._id} 
              item={d} 
              categoria="Disco" 
              actualSelected={seleccion.Disco} 
            />
          ))}
        </div>

       {user && <div className="footer">
          <button className="btn-comprar" onClick={handleComprar}>
              COMPRAR ARSENAL
          </button>
        </div>}
      </div>

      {/* MODAL DE EDICIÓN */}
      {itemEditando && (
        <EditModal 
          item={itemEditando} 
          categoria={catEditando} 
          onClose={() => setItemEditando(null)} 
          onSave={guardarCambios}
        />
      )}
    </>
  );
};

export default Home;