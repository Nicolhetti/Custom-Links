export default {
	name: 'Tu nombre',
	description: 'Una frase corta (o null para no mostrar nada)',
	avatar: 'https://avatars.githubusercontent.com/u/1?v=4',
	backgroundVideo: null, // URL a un .mp4, o null
	backgroundImage: null, // URL a una imagen, o null (si ambos son null: degradado)
	sounds: null, // { hover: '/sounds/x.wav', click: '/sounds/y.wav' } o null
	links: [
		// icon = nombre de un archivo en static/images/icons (sin .svg)
		{ label: 'GitHub', url: 'https://github.com/tu-usuario', icon: 'github' },
		{ label: 'YouTube', url: 'https://www.youtube.com/@tu-canal', icon: 'youtube' }
	]
};
