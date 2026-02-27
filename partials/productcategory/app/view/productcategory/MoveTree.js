Ext.define('CGP.productcategory.view.productcategory.MoveTree', {
    extend: 'Ext.tree.Panel',
    alias: 'widget.productcategorymovetree',
    mixins: ['Ext.ux.util.ResourceInit'],
    autoScroll: true,
    rootVisible: false,
    useArrows: true,
    isMain: true,
    website: 1,
    selModel: {
        selType: 'cellmodel'
    },
    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.productcategory.store.ProductCategory', {
            autoSync: false,
            isMain: me.isMain,
            website: me.website
        });
        me.columns = [{
            xtype: 'treecolumn',
            text: i18n.getKey('name'),
            flex: 1,
            sortable: true,
            dataIndex: 'name',
            locked: true,
        }];
        me.bbar = Ext.create('Ext.PagingToolbar', {//底端的分页栏
            store: me.store,
            displayInfo: false, // 是否 ? 示， 分 ? 信息
            emptyMsg: i18n.getKey('noData')
        });
        me.callParent(arguments);
        me.expandAll();
    }

})