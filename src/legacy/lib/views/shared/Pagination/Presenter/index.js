class PaginationPresenter {
  constructor(model, view) {
    this.model = model;
    this.view = view;
  }

  init() {
    this.view.render(this);
  }

  onPageChange(page) {
    this.model.setCurrentPage(page);
    this.view.render(this);
  }

  getTotalPages() {
    return this.model.getTotalPages();
  }

  getCurrentPage() {
    return this.model.getCurrentPage();
  }

  hasPreviousPage() {
    return this.model.hasPreviousPage();
  }

  hasNextPage() {
    return this.model.hasNextPage();
  }
}

export default PaginationPresenter
