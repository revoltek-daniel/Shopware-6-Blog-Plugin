const { Component } = Shopware;

Component.override('sw-cms-list', {
    methods: {
        createdComponent() {
            // Typ nur einmal registrieren: Der Service wirft beim zweiten Aufruf (z. B. nach Rücknavigation)
            if (this.cmsPageTypeService.getTypeNames().includes('blog_detail') === false) {
                this.cmsPageTypeService.register({name: 'blog_detail', icon: 'regular-tag', title: 'sw-cms.sorting.labelSortByBlogPages'});
            }

            this.$super('createdComponent');
        }
    },
});
