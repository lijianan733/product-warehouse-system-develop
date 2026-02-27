Ext.define('CGP.productcategory.view.productcategory.MoveWindow', {
    extend: 'Ext.window.Window',
    alias: 'widget.productcategorymovewindow',
    mixins: ['Ext.ux.util.ResourceInit'],
    title: i18n.getKey('move') + i18n.getKey('productCategory'),
    layout: {
        type: 'fit',
        padding: 5
    },
    defaults: {
        flex: 1
    },
    modal: true,
    autoDestroy: false,
    closeAction: 'hide',
    constructor: function (config) {
        var me = this;

        me.callParent(arguments);
    },
    bbar: ['->', {
        xtype: 'button',
        text: i18n.getKey('ok'),
        itemId: 'ok',
        disabled: true,
        action: 'confirmmove'
    }, {
        xtype: 'button',
        text: i18n.getKey('cancel'),
        handler: function (btn) {
            btn.ownerCt.ownerCt.close();
        }
    }],
    initComponent: function () {
        var me = this;

        me.items = [{
            xtype: 'productcategorymovetree',
            isMain: me.isMain,
            width: 405,
            height: 500,
            border: false,
            website: me.website
        }, {
            xtype: 'hidden',
            itemId: 'categoryId',
            value: 1
        }];

        me.callParent(arguments);
    }

})