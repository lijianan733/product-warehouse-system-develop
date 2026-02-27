Ext.define('CGP.product.view.relatedproduct.Product', {
    extend: 'Ext.grid.Panel',


    showAddProductWin : function(data,websiteId){
        var me = this;
        var filterData = [];
        me.getStore().each(function(r) {
            filterData.push(r.get('productId'));
        });
        if(window.productId) {
            filterData.push(window.productId);
        }
        if(filterData.length>0) {
            filterData = filterData.join(",");
        } else {
            filterData = null;
        }

        me.addProductWin = Ext.create("CGP.product.view.relatedproduct.ProductSelector", {
            productStore: me.getStore(),
            typeId: this.typeId,
            filterData: filterData,
            websiteId:me.websiteId
        });
        me.addProductWin.show();
    },

    initComponent: function () {

        var me = this;

        me.title = i18n.getKey('product');
        me.store=Ext.create('Ext.data.Store', {
            fields: [{
                name:'id',
                type: 'int'
            }, 'productName', 'productModel', 'productSku','typeId','productId'],
            data: me.data
        });
        me.tbar = [{
            xtype: 'button',
            text: i18n.getKey('add'),
            handler: function() {
              me.showAddProductWin([],38);
            }
        }];
        me.columns = [{
            xtype: 'actioncolumn',
            width:30,
            items:[{
                iconCls: 'icon_remove',
                handler: function(view,rowIndex,colIndex,item,e,record) {
                       view.getStore().removeAt(rowIndex);
                }
            }]
        },{
            text: i18n.getKey('id'),
            dataIndex: 'productId'
        },{
            text: i18n.getKey('name'),
            dataIndex: 'productName',
            width:200
        },{
            text: i18n.getKey('model'),
            dataIndex: 'productModel',
            width:200
        },{
            text: i18n.getKey('sku'),
            dataIndex: 'productSku',
            width:200
        }]
        me.callParent(arguments);

    },

    setTypeId: function(typeId) {
        this.typeId = typeId;
    }
})