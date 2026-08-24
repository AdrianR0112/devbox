/**
 * Nombres y roles confirmados por el equipo.
 * Las fotos y cuentas de GitHub siguen pendientes; por eso los perfiles
 * conservan el estado `pendiente` y la presentación visual existente.
 */
export const equipo = [
  { id: 1, nombre: 'Kevin Peñafiel', rol: 'Analista de Requisitos y QA', github: null, foto: null, pendiente: true },
  { id: 2, nombre: 'Adrian Romero', rol: 'Desarrollador FrontEnd', github: null, foto: null, pendiente: true },
  { id: 3, nombre: 'Steveen Paredes', rol: 'Project Manager', github: null, foto: null, pendiente: true },
  { id: 4, nombre: 'Steeven Toala', rol: 'Desarrollador BackEnd', github: null, foto: null, pendiente: true },
  { id: 5, nombre: 'Erick Agilar', rol: 'Diseñador UX/UI', github: null, foto: null, pendiente: true },
  { id: 6, nombre: 'Gabriel Llerena', rol: 'Arquitecto DB', github: null, foto: null, pendiente: true },
];

export const mision = {
  texto: 'Crear soluciones de software innovadoras y a la medida que impulsen la eficiencia y el crecimiento de nuestros clientes.',
  pendiente: false,
};

export const vision = {
  texto: 'Ser el referente regional en desarrollo tecnológico, reconocidos por la calidad de nuestros productos digitales y nuestra capacidad de adaptación.',
  pendiente: false,
};

export const curso = {
  materia: 'Desarrollo Asistido por Software',
  descripcion:
    'Repositorio académico de proyectos, talleres y deberes. Cada archivo reúne el proceso, la fecha de publicación y la evidencia del equipo completo.',
};
