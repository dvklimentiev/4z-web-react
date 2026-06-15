import UIView from 'UIKit/View'
import './index.scss'

class PaginationView extends UIView {
  constructor() {
    super()
    this.element = document.createElement('div')
    this.element.className = ''

    this.paginationContainer = document.createElement('div')
    this.paginationContainer.classList.add('pagination')
    this.element.appendChild(this.paginationContainer)
  }

  render(presenter) {
    this.clear()
    const totalPages = presenter.getTotalPages()
    const currentPage = presenter.getCurrentPage()

    // Добавляем кнопку "Предыдущая страница"
    const prevButton = this.createButton('←', () => {
      if (presenter.hasPreviousPage()) {
        presenter.onPageChange(currentPage - 1)
      }
    })
    prevButton.disabled = !presenter.hasPreviousPage()
    this.paginationContainer.appendChild(prevButton)

    // Генерируем видимые страницы
    const visiblePages = this.getVisiblePages(currentPage, totalPages)
    visiblePages.forEach((page, index) => {
      const button = this.createButton(
        page === '...' ? '...' : page.toString(),
        () => {
          if (page !== '...') {
            presenter.onPageChange(page)
          }
        }
      )
      button.disabled = page === '...'
      if (page === currentPage) {
        button.classList.add('active')
      }
      this.paginationContainer.appendChild(button)
    })

    // Добавляем кнопку "Следующая страница"
    const nextButton = this.createButton('→', () => {
      if (presenter.hasNextPage()) {
        presenter.onPageChange(currentPage + 1)
      }
    })
    nextButton.disabled = !presenter.hasNextPage()
    this.paginationContainer.appendChild(nextButton)
  }

  createButton(text, onClick) {
    const button = document.createElement('button')
    button.textContent = text
    if (onClick) {
      button.addEventListener('click', onClick)
    }
    return button
  }

  getVisiblePages(currentPage, totalPages) {
    const maxVisiblePages = 3 // Максимальное количество видимых страниц
    const halfMaxVisible = Math.floor(maxVisiblePages / 2)

    const pages = []
    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
      }
    } else {
      const startPage = Math.max(1, currentPage - halfMaxVisible)
      const endPage = Math.min(totalPages, currentPage + halfMaxVisible)

      if (startPage > 2) {
        pages.push(1)
        if (startPage > 3) {
          pages.push('...')
        }
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i)
      }

      if (endPage < totalPages - 1) {
        if (endPage < totalPages - 2) {
          pages.push('...')
        }
        pages.push(totalPages)
      }
    }
    return pages
  }

  getElement() {
    return this.element
  }

  clear() {
    this.paginationContainer.innerHTML = ''
  }
}

export default PaginationView
