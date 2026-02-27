Ext.define('CGP.product.view.relatedproduct.ProductSelector', {
    extend: 'Ext.window.Window',
    modal: true,

    initComponent: function () {
        var me = this,
            filterData = this.filterData || [],
            websiteId = this.websiteId || 38,
            productStore = this.productStore,
            typeId = this.typeId;


        me.title = i18n.getKey('product');
        me.bbar = ['->', {
            xtype: 'button',
            text: i18n.getKey('save'),
            handler: function (btn) {
                var records = me.getValue();
                if (records.length > 0) {
                    var data = [];
                    Ext.Array.each(records, function (record) {
                        data.push({
                            productId: record.get('id'),
                            productName: record.get('name'),
                            productSku: record.get('sku'),
                            productModel: record.get('model'),
                            typeId: typeId
                        });
                    });
                    productStore.loadData(data, true);
                    me.close();
                }
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            handler: function (btn) {
                me.close();
            }
        }];
        me.items = [Ext.create("CGP.product.view.relatedproduct.ProductList", {//Add的面板中所呈现的数据
            itemId: 'productlist',
            filterDate: filterData,
            websiteId: websiteId,
            needTypeFilter: true,
            filterCfg: {
                header: false,
                height: 150        //搜索框所呈现的高度
            }
        })];
        me.callParent(arguments);
    },

    getValue: function () {
        return this.getComponent('productlist').getValue();
    }


});
