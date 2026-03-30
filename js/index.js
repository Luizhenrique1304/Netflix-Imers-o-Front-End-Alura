document.addEventListener('DOMContentLoaded', () => {
	const perfilLinks = document.querySelectorAll('.profile');
 
	perfilLinks.forEach(link => {
		link.addEventListener('click', () => {
			// Busca nome e imagem diretamente nos atributos data-* do link
			const nome = link.getAttribute('data-name') || '';
			let imgSrc = link.getAttribute('data-image') || '';
 
			// Se data-image não estiver disponível, tenta pegar o src da <img> dentro do link
			if (!imgSrc) {
				const imgEl = link.querySelector('img');
				imgSrc = imgEl ? imgEl.getAttribute('src') : '';
			}
 
			// Garante que o caminho da imagem funcione a partir de catalogo/catalogo.html
			// Prefixa "../" para caminhos relativos sem esse prefixo
			if (imgSrc && !imgSrc.startsWith('http') && !imgSrc.startsWith('/') && !imgSrc.startsWith('..')) {
				imgSrc = '../assets/' + imgSrc;
			}
 
			try {
				localStorage.setItem('perfilAtivoNome', nome);
				localStorage.setItem('perfilAtivoImagem', imgSrc);
			} catch (e) {
				console.warn('Não foi possível salvar o perfil ativo no localStorage', e);
			}
 
			// Deixa o link navegar normalmente para catalogo.html
		});
	});
});