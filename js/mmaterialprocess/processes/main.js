Ext.onReady(function () {


    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('process'),
        block: 'mmaterialprocess/processes',
        editPage: 'edit.html',
        //权限控制
        accessControl: true,
        tbarCfg: {
            hiddenButtons: ['create', 'delete']
        },
        gridCfg: {
            store: Ext.create('CGP.mmaterialprocess.processes.store.Process'),
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            editAction: false,
            columns: [{
                xtype: 'actioncolumn',
                itemId: 'actioncolumn',
                sortable: false,
                resizable: false,
                width: 40,
                menuDisabled: true,
                dataIndex: 'belongsToParent',
                items: [
                    {
                        iconCls: 'icon_query icon_margin',
                        itemId: 'actionquery',
                        tooltip: i18n.getKey('check')+i18n.getKey('process'),
                        handler: function (view, rowIndex, colIndex, a, b, record) {
                            JSOpen({
                                id: "process_check",
                                url: path + 'partials/mmaterialprocess/processes/edit.html?id=' + record.get('_id')+'&isOnly=true',
                                title: i18n.getKey('check')+i18n.getKey('process'),
                                refresh: true
                            });
                        }
                    }
                ]
            },{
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
            }]
        },
        // 搜索框
        filterCfg: {
            items: [{
                id: 'idSearchField',
                name: '_id',
                xtype: 'textfield',
                isLike: false,
                fieldLabel: i18n.getKey('id'),
                itemId: 'id'
            }, {
                id: 'nameSearchField',
                name: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                itemId: 'name'
            },
                {
                    name: 'clazz',
                    xtype: 'combo',
                    store: Ext.create('Ext.data.Store', {
                        fields: ['name', 'value'],
                        data: [
                            {name: 'ProcessOperation', value: 'com.qpp.qris.eds.domain.process.ProcessOperation'},
                            {
                                name: 'ProcessRouting', value: 'com.qpp.qris.eds.domain.process.ProcessRouting'
                            }
                        ]
                    }),
                    editable: false,
                    displayField: 'name',
                    valueField: 'value',
                    queryMode: 'local',
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'type'
                }]
        }

    });
});