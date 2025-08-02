import { games } from "./games.js";

const listViewButton = document.querySelector('#listViewButton');
const gridViewButton = document.querySelector('#gridViewButton');
const searchInput = document.querySelector('#nav__searchbar');
const showcaseContainer = document.querySelector('.showcase__tiles--grid');

export let favoritesList = JSON.parse(localStorage.getItem('favoritesList')) || [];

// Create articles in grid view
function GameArticleGridView(game) {

    showcaseContainer.classList.remove('showcase__tiles--list');
    showcaseContainer.classList.add('showcase__tiles--grid');

    // step 1 create element
    // step 2 add attributes or properties
    // step 3 append element 

    // create article
    const gameArticle = document.createElement('article');

    // create game cover
    const gameCover = document.createElement('img');
    gameCover.classList.add('showcase__tile--image');
    gameCover.src = game.cover;
    gameCover.alt = `Cover ${game.title}`;
    gameArticle.appendChild(gameCover);

    // Game Title
    const gameTitle = document.createElement('h3');
    gameTitle.classList.add('showcase__title');
    gameTitle.innerHTML = game.title;
    gameArticle.appendChild(gameTitle);

    // Game Date
    const gameDate = document.createElement('p');
    gameDate.classList.add('showcase__date');
    gameDate.innerHTML = game.date;
    gameArticle.appendChild(gameDate);

    // Game Button
    const gameAddToFavorite = document.createElement('button');
    gameAddToFavorite.classList.add('btn');
    gameArticle.appendChild(gameAddToFavorite);

    // Game Button Icon Wrapper
    const gameButtonWrapper = document.createElement('span');
    gameButtonWrapper.classList.add('icon__wrapper');
    gameAddToFavorite.appendChild(gameButtonWrapper);

    // Game Button Icon Span
    const GameAddFavoriteIcon = document.createElement('span');
    GameAddFavoriteIcon.classList.add('material-symbols-outlined', 'favorite__icon');
    GameAddFavoriteIcon.innerHTML = 'star_rate';
    gameButtonWrapper.appendChild(GameAddFavoriteIcon);


    let alreadyExists = false;

    favoritesList.forEach(element => {

        if(element.title == game.title) {
            alreadyExists = true;
        }
    });

    const gameAddToFavoriteText = document.createElement('small');
    // Game Button Text
    if(!alreadyExists) {
        gameAddToFavoriteText.innerText = 'Add to Favorites';
        gameButtonWrapper.appendChild(gameAddToFavoriteText);
    }
    else 
    {
        // Update UI
        gameAddToFavoriteText.textContent = 'Added to Favorites';
        GameAddFavoriteIcon.textContent = 'check_circle';
        gameArticle.classList.add('added__to-favorite-list');
        gameButtonWrapper.appendChild(gameAddToFavoriteText);
    }

    // Event when clicked
    gameAddToFavorite.addEventListener('click', (e) => {

        let alreadyExists = false;

        favoritesList.forEach(element => {
            if(element.title == game.title){
                alreadyExists = true;
            }
        });

        // Validates if game is already added
        if(!alreadyExists)
        {
            // Update UI
            gameAddToFavoriteText.textContent = 'Added to Favorites';
            GameAddFavoriteIcon.textContent = 'check_circle';
            gameArticle.classList.add('added__to-favorite-list');

            // Create a favorite game object
            const favoriteGame = {
            title: game.title,
            date: game.date,
            cover: game.cover,
            description: game.description || '' // Beschrijving als beschikbaar
            };

            // Push favorite game to FavoritesList
            favoritesList.push(favoriteGame);

            // Save in localstorage
            localStorage.setItem('favoritesList', JSON.stringify(favoritesList));
        }
    });

    // Append elements
    showcaseContainer.appendChild(gameArticle);
}

// Create articles in list view
function GameArticleListView(game) {

    showcaseContainer.classList.remove('showcase__tiles--grid');
    showcaseContainer.classList.add('showcase__tiles--list');

    // step 1 create element
    // step 2 add attributes or properties
    // step 3 append element 

    const article = document.createElement('article');

    // Create List Wrapper
    const listWrapper = document.createElement('div');
    listWrapper.classList.add('showcase__list--wrapper');
    article.appendChild(listWrapper);

    // Create Image 
    const coverImage = document.createElement('img');
    coverImage.classList.add('showcase__list--image');
    coverImage.src = game.cover;
    coverImage.alt = `Cover ${game.cover}`;
    listWrapper.appendChild(coverImage);

    // Create Content Wrapper
    const content = document.createElement('div');
    content.classList.add('showcase__list--content');
    listWrapper.appendChild(content);

    // Create Title
    const title = document.createElement('h3');
    title.classList.add('showcase__list--title');
    title.innerText = game.title;
    content.appendChild(title);

    // Create Date
    const date = document.createElement('p');
    date.classList.add('showcase__list--date');
    date.innerText = game.date;
    content.appendChild(date);

    // Create Description
    const desc = document.createElement('p');
    desc.classList.add('showcase__list--description');
    desc.innerText = game.description;
    content.appendChild(desc);

    // Create Button
    const button = document.createElement('button');
    button.classList.add('showcase__list--btn');
    content.appendChild(button);

        // Create Wrapper
        const iconWrapper = document.createElement('span');
        iconWrapper.classList.add('icon__wrapper');
        button.appendChild(iconWrapper);

        // Add Icon
        const buttonIcon = document.createElement('span');
        buttonIcon.classList.add('material-symbols-outlined', 'favorite__icon');
        buttonIcon.textContent = `star_rate`;
        iconWrapper.appendChild(buttonIcon);

        let alreadyExists = false;

        favoritesList.forEach(element => {

            if(element.title == game.title) {
                alreadyExists = true;
            }
        });

        // Create button text
        const buttonText = document.createElement('small');
        if(!alreadyExists) {
            buttonText.textContent = `Add to Favorites`;
            iconWrapper.appendChild(buttonText);
        }
        else
        {
            // Update UI
            buttonText.textContent = 'Added to Favorites';
            buttonIcon.textContent = 'check_circle';
            article.classList.add('added__to-favorite-list');
            iconWrapper.appendChild(buttonText);
        }
    // Event when clicked
    button.addEventListener('click', (e) => {

        let alreadyExists = false;

        favoritesList.forEach(element => {
            if(element.title == game.title){
                alreadyExists = true;
            }
        });

        // Validates if game is already added
        if(!alreadyExists) {
            // Update UI
            buttonText.textContent = 'Added to Favorites';
            buttonIcon.textContent = 'check_circle';
            article.classList.add('added__to-favorite-list');

            // Create a favorite game object
            const favoriteGame = {
                title: game.title,
                date: game.date,
                cover: game.cover,
                description: game.description
            };
        
            // Push favorite game to FavoritesList
            favoritesList.push(favoriteGame);
        
            // Save in localstorage
            localStorage.setItem('favoritesList', JSON.stringify(favoritesList));
        }
    });


    // Create Divider
    const divider = document.createElement('div');
    divider.classList.add('showcase__list--divider');
    article.appendChild(divider);

    // Append Elements
    showcaseContainer.appendChild(article);
}

// Display all game objects
function displayAllGames() {

    document.querySelector('#showcase__tiles').innerHTML = ``;

    // save input value 
    const chars = searchInput.value;

    // filter if result has the required characters
    games.filter((game) => chars ? game.title.toLowerCase().includes(chars.toLowerCase()) || game.date.includes(chars) : true)
    .forEach((game) => {

            // Display in grid view
            if (document.querySelector('.showcase__tiles--grid')) 
            {
                GameArticleGridView(game);
            }
            // display in list view
            else if(document.querySelector('.showcase__tiles--list'))
            {
              GameArticleListView(game);
            }
    });
    gameCounter();
}

// Render all games
displayAllGames();

searchInput.addEventListener('input', (e) => {
    displayAllGames();
})

// Count amount of game titles
function gameCounter() {

    // Find all articles that are not hidden
    const visibleGames = showcaseContainer.querySelectorAll('article').length;

     // Total number of games
     const totalGames = games.length;

     //  Update the counter
    const counterElement = document.querySelector('#totalAmountOfGames');
    counterElement.innerText = `${visibleGames} Titles`;
}

// List view
listViewButton.addEventListener('click', () => {

    // Display all game objects
    function displayAllGamesInListView() {
        document.querySelector('#showcase__tiles').innerHTML = ``;

        games.forEach((game) => {
            // Search game by title or date
            GameArticleListView(game);
        });

        gameCounter();
    }

    displayAllGamesInListView();
});

// Grid View
gridViewButton.addEventListener('click', () => {

    // Display all game objects
    function displayAllGames() {
        document.querySelector('#showcase__tiles').innerHTML = ``;

        games.forEach((game) => {
            // Search game by title or date
            GameArticleGridView(game);
        });

        gameCounter();
    }

    displayAllGames();

});


