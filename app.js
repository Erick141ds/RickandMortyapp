const url = 'https://rickandmortyapi.com/api/character/'
const container = document.querySelector('.container')
const details = document.querySelector('.details')

/* Obtener datos */
const getData = (url) => fetch(url).then(res => res.json())

/* Crear tarjeta */
const createCard = (character) => {
    const div = document.createElement('div')
    div.className = 'card'

    div.innerHTML = `
        <div class="card-inner">
            <div class="card-front">
                <h2>${character.name}</h2>
                <img src="${character.image}" alt="${character.name}">
            </div>

            <div class="card-back">
                <h3>${character.name}</h3>
                <p><strong>Estado:</strong> ${character.status}</p>
                <p><strong>Género:</strong> ${character.gender}</p>
                <p><strong>Origen:</strong> ${character.origin.name}</p>
                <p><strong>Ubicación:</strong> ${character.location.name}</p>
            </div>
        </div>
    `
    return div
}

/* Cargar personajes (con página opcional) */
const loadCharacters = (page = 1) => {
    container.innerHTML = ''

    fetch(url + `?page=${page}`)
        .then(res => res.json())
        .then(data => {
            data.results.forEach(character => {
                container.appendChild(createCard(character))
            })
        })
}

/* Mostrar / ocultar detalles */
const switchInvisible = () => {
    container.classList.toggle('invisible')
    details.classList.toggle('invisible')
}

/* Buscar por ID (click) */
const searchById = (e) => {
    if (e.target.classList.contains('btn')) {
        const id = e.target.dataset.id

        getData(url + id)
            .then(character => {
                details.querySelector('div').innerHTML = `
                    <h2>${character.name}</h2>
                    <img src="${character.image}">
                    <p><strong>Género:</strong> ${character.gender}</p>
                    <p><strong>Estado:</strong> ${character.status}</p>
                    <p><strong>Ubicación:</strong> ${character.location.name}</p>
                    <p><strong>Origen:</strong> ${character.origin.name}</p>
                `
                switchInvisible()
            })
    }
}

container.addEventListener('click', searchById)

/* BOTÓN DE BÚSQUEDA */
const input = document.querySelector('#searchInput')
const btnSearch = document.querySelector('#btnSearch')

const searchCharacter = () => {
    const name = input.value.trim()

    if (name === '') {
        loadRandomCharacters()
        return
    }

    container.innerHTML = ''

    fetch(url + `?name=${name}`)
        .then(res => {
            if (!res.ok) throw new Error()
            return res.json()
        })
        .then(data => {
            data.results.forEach(character => {
                container.appendChild(createCard(character))
            })
        })
        .catch(() => {
            container.innerHTML = '<p>No se encontraron resultados</p>'
        })
}

/* Eventos */
btnSearch.addEventListener('click', searchCharacter)

input.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') searchCharacter()
})

input.addEventListener('input', () => {
    if (input.value.trim() === '') {
        loadRandomCharacters()
    }
})

/* Cargar personajes aleatorios al iniciar */
const loadRandomCharacters = () => {
    const page = Math.floor(Math.random() * 42) + 1
    loadCharacters(page)
}

loadRandomCharacters()
