const newQuoteElement = document.querySelector('.js-new-quote')
const QuoteElement = document.querySelector('.js-quote')
const AuthorElement = document.querySelector('.js-author')
const ErrorElement = document.querySelector('.js-error')

newQuoteElement.addEventListener('click', () => {
  fetchData()
})

async function fetchData() {
  try {
    const response = await fetch('https://dummyjson.com/quotes/random')
       if (!response.ok) {
        throw new Error(`something went wrong, status code: ${response.status}`)
      }
    
    const data = await response.json()
    
    QuoteElement.innerHTML = data.quote
    AuthorElement.textContent = data.author
    ErrorElement.classList.add('hidden')
  }
  catch (error) {
    
    if(error instanceof TypeError) {
      ErrorElement.textContent = 'Network error. Please check your connection and try again.'
    }else{
      ErrorElement.textContent = error.message
    }
    ErrorElement.classList.remove('hidden')
  }

}