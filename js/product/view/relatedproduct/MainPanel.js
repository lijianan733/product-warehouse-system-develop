Ext.define('CGP.product.view.relatedproduct.MainPanel', {
    extend: 'Ext.container.Container',
    alias: 'widget.relatedproductmain',


    layout: {
        type: 'hbox',
        align: 'stretch'
    },

    initComponent: function () {
         var me = this,
            data = me.data;
        me.data = data.relatedProducts||[];
        me.websiteId = data.mainCategory.website;



        me.title = i18n.getKey('relatedProduct');

        me.callParent(arguments);
        me.content = me;
        me.initPanel();
    },

    /**
     * 获取所有关联产品类型
     * 每个类型初始化为一个panel
     */
    initPanel: function () {
        var me = this;
        Ext.Ajax.request({
            url: adminPath + 'api/relatedProductTypes',
            method: 'GET',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (resp, operation) {
                var r = Ext.JSON.decode(resp.responseText);
                if (r.success) {
                   var tree =  me.createTree(r.data);
                   var content = Ext.create('CGP.product.view.relatedproduct.Product', {
                       flex:4,
                       data: me.data,
                       websiteId:me.websiteId
                   }) ;
                    me.productPanel = content;
                    me.add(tree);
                    me.add(content);
                } else {
                    Ext.Msg.alert(i18n.getKey('prompt'), r.data.message);
                }
            },
            failure: function (resp, operation) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });

    },

    createTree: function (data) {

        var me = this;

        Ext.Array.each(data, function (item) {
            item.text = item.name;
            item.leaf = true;
        });

        var tree = Ext.create('CGP.product.view.relatedproduct.Tree', {
            data: data,
            flex: 1,
            listeners: {
                select: function(tree,record,item) {
                    var id  = record.get('id');
                    var store = me.productPanel.getStore();
                    store.clearFilter();
                    store.addFilter([{
                        filterFn: function(item) {
                            return item.get('typeId')==id;
                        }
                    }]);
                    me.productPanel.setTypeId(id);
                },
                afterrender: function(tree) {
                    tree.getSelectionModel().select(tree.getRootNode().getChildAt(0));
                }
            }
        });
        return tree;
    },

    getValue: function() {
        var me = this;
        var store = me.productPanel.getStore();
        var filter = store.filters.getAt(0);
        store.clearFilter();
        var data = [];
        store.data.each(function(record) {
            data.push(record.getData());
        });
        store.addFilter(filter);
        return data;
    }
})