/**
 * @author xiu
 * @date 2023/4/24
 */
Ext.define("CGP.materialdescriptioninfo.view.WindowProductAttributel", {
    extend: "Ext.panel.Panel",
    alias: 'widget.productattributel',
    layout: 'fit',
    productId: null,
    componentInit: false,
    initComponent: function () {
        var me = this;
        me.items = [
            Ext.create('CGP.materialdescriptioninfo.view.WindowProductInfo', {
                itemId: 'productAttributelInfo',
                title: i18n.getKey('productAttributelInfo'),
                header: {
                    hidden: true,
                },
                width: "100%",
                productId: me.productId
            })
        ];
        me.callParent();
    },
});