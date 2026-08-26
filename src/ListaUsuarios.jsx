import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

function ListaUsuarios() {
  // Estado para la lista
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)

  // Estados nuevos para el formulario
  const [nombre, setNombre] = useState('')
  const [correo, setCorreo] = useState('')
  const [edad, setEdad] = useState('')

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  // 1. Función para Leer (Consultar)
  async function obtenerUsuarios() {
    const { data, error } = await supabase
      .from('usuarios')
      .select('*')
      
    if (error) {
      console.error('Error al traer usuarios:', error)
    } else {
      setUsuarios(data)
      setCargando(false)
    }
  }

  // 2. Función nueva para Crear (Insertar)
  async function agregarUsuario(e) {
    e.preventDefault() 

    const { error } = await supabase
      .from('usuarios')
      .insert([
        { nombre: nombre, correo: correo, edad: parseInt(edad) }
      ])

    if (error) {
      console.error('Error al insertar usuario:', error)
      alert('Hubo un error al guardar')
    } else {
      // Limpiamos los campos del formulario
      setNombre('')
      setCorreo('')
      setEdad('')
      // Volvemos a consultar la lista para ver al nuevo usuario
      obtenerUsuarios()
    }
  }

  if (cargando) return <p>Cargando usuarios...</p>

  return (
    <div>
      {/* Sección del Formulario */}
      <h2>Agregar nuevo usuario</h2>
      <form onSubmit={agregarUsuario} style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Nombre" 
          value={nombre} 
          onChange={(e) => setNombre(e.target.value)} 
          required 
          style={{ marginRight: '10px' }}
        />
        <input 
          type="email" 
          placeholder="Correo" 
          value={correo} 
          onChange={(e) => setCorreo(e.target.value)} 
          required 
          style={{ marginRight: '10px' }}
        />
        <input 
          type="number" 
          placeholder="Edad" 
          value={edad} 
          onChange={(e) => setEdad(e.target.value)} 
          required 
          style={{ marginRight: '10px', width: '70px' }}
        />
        <button type="submit">Guardar</button>
      </form>

      {/* Sección de la Lista (la que ya tenías) */}
      <h2>Lista de usuarios</h2>
      <ul>
        {usuarios.map((u) => (
          <li key={u.id}>
            {u.nombre} - {u.correo} ({u.edad ?? 'sin edad'})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ListaUsuarios