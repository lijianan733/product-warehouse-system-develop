Ext.onReady(function () {
    var mmtId = JSGetQueryString('mmtId');
    var isReadOnly = JSGetQueryString('isReadOnly') == 'true';
    var store = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.RelationShipStore', {
        pageSize: 1000,
        mmtId: mmtId
    });
    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');

    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('process'),
        block: 'mmaterialprocess/processes',
        editPage: 'edit.html',
        isReadOnly: isReadOnly,
        tbarCfg: {
            disabledButtons: [],
            btnCreate: {
                handler: function (btn) {
                    var grid = btn.ownerCt.ownerCt;
                    Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.SelectMaterialWin', {
                        mmtId: mmtId,
                        editOrNew: 'new',
                        outGrid: grid,
                    }).show();
                }
            },
            btnConfig: {
                iconCls: 'icon_copy',
                text: i18n.getKey('copy'),
                disabled: false,
                handler: function () {
                    var records = page.grid.getSelectionModel().getSelection();
                    var record = records[0];
                    if (records.length > 1 || records.length == 0) {
                        Ext.Msg.alert('提示', '请选择一条记录！')
                    } else {

                        var version = 0;
                        var data = record.data;
                        var mmtId = data.mmtId;
                        var smtId = data.smtId;
                        store.each(function (record) {
                            if (record.get('mmtId') == mmtId && record.get('smtId') == smtId) {
                                var currentVersion = record.get('version');
                                if (currentVersion >= version) {
                                    version = currentVersion;
                                }
                            }
                        });
                        delete data._id;
                        data.state = 'DEBUG';
                        data.version = version + 1;
                        Ext.Msg.confirm('提示', '是否复制该记录？', callback);

                        function callback(verify) {
                            if (verify == 'yes') {
                                Ext.Ajax.request({
                                    url: mBomApiPath + 'api/eds/productMaterialsRelationship',
                                    method: 'POST',
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    jsonData: data,
                                    success: function (res) {
                                        var responseMessage = Ext.JSON.decode(res.responseText);
                                        if (responseMessage.success) {
                                            store.load();
                                            Ext.Msg.alert('提示', '复制成功！');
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
                }
            }
        },
        gridCfg: {
            store: store,
            frame: false,
            features: [
                {
                    ftype: 'grouping',
                    groupHeaderTpl: [
                        i18n.getKey('group') + i18n.getKey('sellMaterial') + i18n.getKey('id') + '：',
                        '<span style="color:red;">{name:this.smtId}</span>',
                        ' ',
                        {
                            smtId: function (name) {
                                return name;
                            }
                        }
                    ]

                }
            ],
            columnDefaults: {
                autoSizeColumn: true
            },
            listeners: {
                'beforeselect': function (selModel, record, index) {
                    //任何状态都可以复制
                    /*if (record.get('state') == 'RELEASE' || record.get('state') == 'DEPRECATED') {
                        return false;
                    } else {
                        return true;
                    }*/
                },
                "render": function (grid) {

                    store.on('load', function () {
                        var lastRecord = store.getAt(store.getCount() - 1);
                        var version;
                        if (Ext.isEmpty(lastRecord)) {
                            version = 1;
                        } else {
                            version = parseInt(lastRecord.get('version')) + 1;
                        }
                        page.version = version;
                    })

                }
            },
            editAction: false,
            columns: [
                {
                    xtype: 'actioncolumn',
                    itemId: 'actioncolumn',
                    sortable: false,
                    resizable: false,
                    width: 40,
                    menuDisabled: true,
                    items: [
                        {
                            iconCls: isReadOnly ? 'icon_query' : 'icon_edit icon_margin',
                            itemId: 'actionedit',
                            tooltip: isReadOnly ? i18n.getKey('check') : i18n.getKey('modify'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var id = record.get('_id');
                                JSOpen({
                                    id: 'edit_mbomsbomrelationship',
                                    url: path + 'partials/mmaterialprocess/mbom/view/mbomsbomrelationship/edit.html' +
                                        '?id=' + id +
                                        '&mmtId=' + mmtId +
                                        '&editOrNew=edit' +
                                        '&isReadOnly=' + isReadOnly,
                                    title: (isReadOnly ? i18n.getKey('check') : i18n.getKey('edit')) + i18n.getKey('bomrelationship') + '(' + id + ')',
                                    refresh: true
                                })
                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            itemId: 'actiondelete',
                            tooltip: i18n.getKey('delete'),
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var id = record.get('_id');
                                var store = view.getStore();
                                controller.deleteRecord(id, store);
                            }
                        }
                    ]
                },
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    xtype: 'gridcolumn',
                    itemId: 'id',
                    sortable: true
                },
                {
                    text: i18n.getKey('sell') + i18n.getKey('material'),
                    dataIndex: 'smtId',
                    flex: 1,
                    xtype: 'gridcolumn',
                    itemId: 'smt'
                },
                {
                    text: i18n.getKey('manufactureMaterial'),
                    dataIndex: 'mmtId',
                    flex: 1,
                    xtype: 'gridcolumn',
                    itemId: 'mmt'
                },
                {
                    text: i18n.getKey('status'),
                    dataIndex: 'state',
                    flex: 1,
                    xtype: 'gridcolumn',
                    itemId: 'state'
                }, {
                    text: i18n.getKey('bomType'),
                    dataIndex: 'bomType',
                    flex: 1,
                    xtype: 'gridcolumn',
                    itemId: 'bomType'
                }, {
                    text: i18n.getKey('enable'),
                    dataIndex: 'enable',
                    flex: 1,
                    xtype: 'gridcolumn',
                    itemId: 'enable'
                }, {
                    text: i18n.getKey('apiVersion'),
                    dataIndex: 'apiVersion',
                    flex: 1,
                    xtype: 'gridcolumn',
                    itemId: 'apiVersion'
                }, {
                    text: i18n.getKey('version'),
                    dataIndex: 'version',
                    flex: 1,
                    itemId: 'version'
                }
            ]
        },
        // 搜索框
        filterCfg: {
            items: [
                {
                    id: 'idSearchField',
                    name: '_id',
                    xtype: 'textfield',
                    isLike: false,
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id'
                },
                {
                    id: 'smtId',
                    name: 'smtId',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('sell') + i18n.getKey('material'),
                    itemId: 'smt'
                }, {
                    id: 'mmtId',
                    name: 'mmtId',
                    xtype: 'textfield',
                    isLike: false,
                    itemId: 'mmt',
                    hidden: true,
                    value: JSGetQueryString('mmtId')
                }, {
                    xtype: 'combo',
                    name: 'state',
                    itemId: 'state',
                    fieldLabel: i18n.getKey('status'),
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'display', 'value'
                        ],
                        data: [
                            {
                                display: 'DEBUG',
                                value: 'DEBUG'
                            },
                            {
                                display: 'RELEASE',
                                value: 'RELEASE'
                            }, {
                                display: 'DRAFT',
                                value: 'DRAFT'
                            }/*, {
                                display: 'DEPRECATED',
                                value: 'DEPRECATED'
                            }*/
                        ]
                    }),
                    valueField: 'value',
                    editable: false,
                    displayField: 'display'
                }
            ]
        }

    });
});
