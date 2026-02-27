/*Ext.define('CGP.mmaterialprocess.processes.view.ChildrenList', {
    extend: 'CGP.common.commoncomp.QueryGrid',
    itemId: 'childrenGrid',
    initComponent: function () {
        var me = this;
        me.store = Ext.create('CGP.mmaterialprocess.processes.store.Process');
        var controller = Ext.create('CGP.mmaterialprocess.processes.controller.Controller');
        me.gridCfg = {
            editAction: false,
            deleteAction: false,
            store: me.store,
            defaults: {
                width: 180
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: 'id',
                    sortable: true
                }, {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    width: 180,
                    xtype: 'gridcolumn',
                    itemId: 'name'
                },{
                    text: i18n.getKey('type'),
                    dataIndex: 'clazz',
                    xtype: 'gridcolumn',
                    width: 180,
                    itemId: 'tech',
                    renderer: function(value,mate,record){
                        return '<div style="color: green">' + i18n.getKey(value.split('.').pop()) + '</div>';
                    }
                }, {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    xtype: 'gridcolumn',
                    width: 280,
                    itemId: 'description'
                }
            ]
        };
        me.callParent(arguments);
    },

    refreshData: function (data) {
        var me = this;
        me.data = data;
        var store = me.getStore();
        store.proxy.url = mBomApiPath + 'api/eds/processes/'+data._id + '/children';
        store.load();
    }
});*/
Ext.define("CGP.mmaterialprocess.processes.view.ChildrenList", {
    extend: "Ext.grid.Panel",
    itemId: 'childrenGrid',
    viewConfig: {
        enableTextSelection: true
    },
    defaults: {
        width: 150
    },

    initComponent: function () {
        var me = this;

        me.title = i18n.getKey('routingChildren');
        me.store = Ext.create('CGP.mmaterialprocess.processes.store.Process',{
            proxy:{
                type:'uxrest',
                url: mBomApiPath + 'api/eds/management/processes',
                reader:{
                    type:'json',
                    root:'data'
                }
            },

            autoLoad: false
        });
        var controller = Ext.create('CGP.mmaterialprocess.processes.controller.Controller');
        me.columns = [
            {
                text: i18n.getKey('id'),
                dataIndex: '_id',
                xtype: 'gridcolumn',
                itemId: 'id',
                sortable: true
            }, {
                text: i18n.getKey('name'),
                dataIndex: 'name',
                width: 180,
                xtype: 'gridcolumn',
                itemId: 'name',
                renderer: function(value,metadata){
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            },{
                text: i18n.getKey('type'),
                dataIndex: 'clazz',
                xtype: 'gridcolumn',
                width: 180,
                itemId: 'tech',
                renderer: function(value,mate,record){
                    return '<div style="color: green">' + i18n.getKey(value.split('.').pop()) + '</div>';
                }
            }, {
                text: i18n.getKey('description'),
                dataIndex: 'description',
                xtype: 'gridcolumn',
                width: 320,
                itemId: 'description',
                renderer: function(value,metadata){
                    metadata.tdAttr = 'data-qtip="' + value + '"';
                    return value;
                }
            }
        ];
        me.callParent(arguments);
        me.content = me;
    },

    refreshData: function (data) {
        var me = this;
        me.data = data;
        var store = me.getStore();
        store.proxy.url = mBomApiPath + 'api/eds/processes/'+data._id + '/children';
        store.load();
    }

});
