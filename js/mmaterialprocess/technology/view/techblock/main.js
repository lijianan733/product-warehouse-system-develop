Ext.define('CGP.mmaterialprocess.technology.view.techblock.main', {
    extend: 'Ext.container.Viewport',
    layout: 'border',
    modal: true,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('techblock');
        me.techId = JSGetQueryString('techId');
        me.techType = JSGetQueryString('techType');
        var store = Ext.create('CGP.mmaterialprocess.technology.view.techblock.store.TechBlockStore'
        );
        var grid = Ext.create('CGP.common.commoncomp.QueryGrid', {
            header: false,
            region: 'center',
            gridCfg: {
                editAction: false,
                deleteAction: false,
                selType: 'rowmodel',
                store: store,
                tbar: [
                    {
                        xtype: 'button',
                        iconCls: 'icon_create',
                        text: i18n.getKey('add'),
                        handler: function (btn) {
                            me.editTechBlock('new', me.techId,me.techType,'');
                        }
                    }
                ],
                multiSelect: true,
                defaults: {
                    width: 200
                },
                columns: [
                    {
                        xtype: 'actioncolumn',
                        itemId: 'actioncolumn',
                        sortable: false,
                        resizable: false,
                        tdCls: 'vertical-middle',
                        width: 70,
                        menuDisabled: true,
                        items: [
                            {
                                iconCls: 'icon_edit icon_margin',
                                itemId: 'actionedit',
                                tooltip: i18n.getKey('edit'),
                                handler: function (view, rowIndex, colIndex, a, b, record) {
                                    me.editTechBlock('modify', me.techId,me.techType, record.getId());
                                }
                            },
                            {
                                iconCls: 'icon_remove icon_margin',
                                itemId: 'actionedit',
                                tooltip: i18n.getKey('delete'),
                                handler: function (view, rowIndex, colIndex, a, b, record) {
                                    me.deleteRecord(record.getId(), store);
                                }
                            }
                        ]
                    },
                    {
                        dataIndex: '_id',
                        text: i18n.getKey('id'),
                        itemId: '_id',
                        tdCls: 'vertical-middle',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    },
                    {
                        dataIndex: 'clazz',
                        text: i18n.getKey('type'),
                        itemId: 'clazz',
                        width: 300,
                        tdCls: 'vertical-middle',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value.split('.').pop() + '"';
                            return value.split('.').pop();
                        }
                    },
                    {
                        dataIndex: 'absoluteOrder',
                        text: i18n.getKey('sortOrder'),
                        itemId: 'name',
                        tdCls: 'vertical-middle',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    },
                    {
                        dataIndex: 'state',
                        text: i18n.getKey('status'),
                        width: 200,
                        tdCls: 'vertical-middle',
                        itemId: 'productMaterialViewTypeId',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + i18n.getKey(value) + '"';
                            return i18n.getKey(value);
                        }
                    },
                    {
                        dataIndex: 'description',
                        text: i18n.getKey('description'),
                        itemId: 'description',
                        width: 350,
                        tdCls: 'vertical-middle',
                        renderer: function (value, metadata) {
                            metadata.tdAttr = 'data-qtip="' + value + '"';
                            return value;
                        }
                    }

                ]
            },
            filterCfg: {
                defaults: {
                    width: 280
                },
                items: [
                    {
                        name: '_id',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('id'),
                        itemId: '_id',
                        isLike: false
                    },
                    {
                        name: 'description',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description'
                    },{
                        fieldLabel: i18n.getKey('type'),
                        name: 'clazz',
                        xtype: 'combo',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', {name: 'value', type: 'string'}],
                            data: [
                                {name: 'SingleTechBlock', value: 'com.qpp.qris.eds.domain.techblock.SingleTechBlock'},
                                {name: 'PostTechBlock', value: 'com.qpp.qris.eds.domain.techblock.PostTechBlock'}, {
                                    name: 'PreTechBlock', value: 'com.qpp.qris.eds.domain.techblock.PreTechBlock'
                                }
                            ]
                        }),
                        queryMode: 'local',
                        displayField: 'name',
                        valueField: 'value',
                        //hidden: true,
                        itemId: 'type'
                    },{
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('status'),
                        name: 'state',
                        editable: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', {name: 'value', type: 'string'}],
                            data: [
                                {name: '正在使用', value: 'Effective'},
                                {name: '未使用', value: 'Ineffective'}
                            ]
                        }),
                        queryMode: 'local',
                        displayField: 'name',
                        valueField: 'value',
                        itemId: 'state'
                    },
                    {
                        name: 'primaryTech.idReference',
                        xtype: 'textfield',
                        hidden: true,
                        value: me.techId,
                        itemId: 'primaryTech'
                    }

                ]
            }
        });
        me.items = [grid];
        me.callParent(arguments);
    },
    editTechBlock: function (editOrNew,techId,techType,techBlockId) {
        JSOpen({
            id: 'editTechBlock',
            url: path + 'partials/mmaterialprocess/technology/view/edittechblock.html?techId='+techId+'&techType='+techType+'&techBlockId='+techBlockId+'&editOrNew='+editOrNew,
            title: i18n.getKey(editOrNew) + i18n.getKey('techBlock'),
            refresh: true
        });
    },
    deleteRecord: function (recordId,store) {
        var currentPage = store.currentPage;
        Ext.Msg.confirm('提示','是否删除记录',callback);
        function callback(id){
            if(id == 'yes'){
                Ext.Ajax.request({
                    url: mBomApiPath + 'api/eds/techblocks/' + recordId,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (res) {
                        var responseMessage = Ext.JSON.decode(res.responseText);
                        if (responseMessage.success) {

                            store.loadPage(currentPage);
                        } else {
                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                });
            }
        }

    }
});
