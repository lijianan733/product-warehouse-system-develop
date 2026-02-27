
Ext.define('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.WhiteNodesPanel', {

    extend: 'Ext.form.Panel',
    alias: 'widget.whitenodespanel',
    defaultType: 'displayfield',
    bodyStyle: 'border:0 1 0 0;border-color:silver;',
    bodyPadding: '0 10 0 0',
    //autoScroll: true,
    header: false,
    /*defaults: {
        labelAlign: 'left',
        margin: '0 0 3 6',
        width: 600
    },*/
    layout: {
        type: 'column',
        columnCount: 2
    },
    editable: true,
    initComponent: function () {

        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');

        me.items = [
            {
                name: 'whiteMmNodes',
                xtype: 'gridfield',
                valueType: 'id',
                gridConfig: {
                    selModel: new Ext.selection.RowModel({
                        mode: 'MULTI'
                    }),
                    renderTo: JSGetUUID(),
                    store: Ext.create("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.FilterNodesStore"),
                    //minHeight: 200,
                    width: 350,
                    columns: [{
                        xtype: 'actioncolumn',
                        itemId: 'actioncolumn',
                        width : 60,
                        sortable: false,
                        resizable: false,
                        menuDisabled: true,
                        items: [{
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                store.removeAt(rowIndex);
                            }
                        }]
                    },{
                        text: i18n.getKey('编号'),
                        sortable : false,
                        dataIndex: 'id'
                    }, {
                        text: i18n.getKey('type'),
                        dataIndex: 'type'
                    }],
                    tbar: [{
                        text: i18n.getKey('add'),
                        handler: function () {
                            var store = this.ownerCt.ownerCt.getStore();
                            controller.editNode( store,null ,'new','mm');
                        }
                    }]

                },
                fieldLabel: i18n.getKey('物料节点编号'),
                itemId: 'mmNodes'
            },
            {
                name: 'whiteMbiNodes',
                xtype: 'gridfield',
                valueType: 'id',
                gridConfig: {
                    selModel: new Ext.selection.RowModel({
                        mode: 'MULTI'
                    }),
                    store: Ext.create("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.FilterNodesStore"),
                    //minHeight: 200,
                    width: 350,
                    renderTo: JSGetUUID(),
                    columns: [{
                        xtype: 'actioncolumn',
                        itemId: 'actioncolumn',
                        width : 60,
                        sortable: false,
                        resizable: false,
                        menuDisabled: true,
                        items: [{
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actionremove',
                            tooltip: 'Remove',
                            handler: function (view, rowIndex, colIndex) {
                                var store = view.getStore();
                                store.removeAt(rowIndex);
                            }
                        }]
                    },{
                        text: i18n.getKey('编号'),
                        sortable : false,
                        dataIndex: 'id'
                    }, {
                        text: i18n.getKey('type'),
                        dataIndex: 'type',
                        sortable : true,
                        minValue: 0
                    }],
                    tbar: [{
                        text: i18n.getKey('add'),
                        handler: function () {
                            var store = this.ownerCt.ownerCt.getStore();
                            controller.editNode( store,null ,'new','mbi');
                        }
                    }]

                },
                fieldLabel: i18n.getKey('mbi节点编号'),
                itemId: 'mbiNodes'
            }
        ];

        //        me.title = i18n.getKey('deliveryInformation');
        //me.title = '<font color=green>' + i18n.getKey('receiverInfo') + '</font>';
        me.dockedItems = [
            {
                xtype: 'toolbar',
                dock: 'top',
                //style: 'background-color:silver;',
                color: 'black',
                bodyStyle: 'border-color:white;',
                border: '0 0 0 0',
                items: [
                    {
                        xtype: 'displayfield',
                        fieldLabel: false,
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey(me.resultTitle) + '</font>'
                    }
                ]

            }
        ];
        /*if (me.editable) {
         me.tbar = [{
         xtype: 'button',
         text: i18n.getKey('edit'),
         action: 'edit'
         }];
         }*/

        me.callParent(arguments);

    },
    getValue: function () {
        var me = this;
        var mmNodesCmp = me.getComponent('mmNodes');
        var mbiNodesCmp = me.getComponent('mbiNodes');
        var mbiNodes = mbiNodesCmp.getSubmitValue();
        var mmNodes = mmNodesCmp.getSubmitValue();
        var resultValue = {
            mbiNodes: mbiNodes,
            mmNodes: mmNodes,
            clazz: me.clazz
        };

        return resultValue;
    },
    setValue: function (data) {
        var me = this;
        var mbiNodes = [];
        var mmNodes = [];
        Ext.Array.each(data.mbiNodes,function (item) {
            mbiNodes.push({
                id: item,
                type: 'mbi'
            })
        });
        Ext.Array.each(data.mmNodes,function (item) {
            mmNodes.push({
                id: item,
                type: 'mm'
            })
        });
        var mmNodesCmp = me.getComponent('mmNodes');
        var mbiNodesCmp = me.getComponent('mbiNodes');
        mmNodesCmp.setSubmitValue(mmNodes);
        mbiNodesCmp.setSubmitValue(mbiNodes);
    }

});