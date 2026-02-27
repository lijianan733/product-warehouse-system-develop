Ext.define("CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.view.subrelation.SelectMaterialWin", {
    extend: 'Ext.window.Window',
    modal: true,
    resizable: false,
    width: 450,
    height: 200,
    layout: 'fit',
    bodyStyle: {
        padding: '10px',
        paddingTop: '20px'
    },
    defaults: {
        width: 350
    },
    outGrid: null,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('select') + i18n.getKey('sell') + i18n.getKey('material');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.controller.Controller');
        me.items = [
            {
                xtype: 'form',
                border: false,
                padding: '20 20 0 20',
                items: [
                    {
                        name: 'material',
                        xtype: 'uxtreecombohaspaging',
                        fieldLabel: i18n.getKey('sell') + i18n.getKey('material'),
                        itemId: 'displayMaterial',
                        store: Ext.create('CGP.mmaterialprocess.mbom.view.mbomsbomrelationship.store.MaterialOnlyType'),
                        displayField: 'name',
                        width: 300,
                        haveReset: true,
                        valueField: '_id',
                        allowBlank: false,
                        treeWidth: 450,
                        id: 'displayMaterial',
                        editable: false,
                        selType: 'rowmodel',
                        rootVisible: false,
                        selectChildren: false,
                        canSelectFolders: true,
                        multiselect: false,
                        selectedRecordsWindowWidth: 500,
                        defaultColumnConfig: {
                            renderer: function (value, metaData, record) {
                                if (record.getId()) {
                                    return value + '(' + record.getId() + ')'
                                }
                            }
                        },
                        extraColumn: [
                            {
                                text: i18n.getKey('type'),
                                flex: 1,
                                dataIndex: 'type',
                                renderer: function (value) {
                                    var type;
                                    if (value == 'MaterialSpu') {
                                        type = '<div style="color: green">' + i18n.getKey('SMU') + '</div>'
                                    } else if (value == 'MaterialType') {
                                        type = '<div style="color: blue">' + i18n.getKey('SMT') + '</div>'
                                    }
                                    return type;
                                }

                            }
                        ],
                        showSelectColumns: [
                            {
                                dataIndex: '_id',
                                flex: 1,
                                text: i18n.getKey('id')
                            },
                            {
                                dataIndex: 'name',
                                text: i18n.getKey('name'),
                                flex: 3
                            },
                            {
                                dataIndex: 'clazz',
                                text: i18n.getKey('type'),
                                flex: 2,
                                renderer: function (value) {
                                    var type;
                                    if (value == 'com.qpp.cgp.domain.bom.MaterialSpu') {
                                        type = '<div style="color: green">' + i18n.getKey('SMU') + '</div>'
                                    } else if (value == 'com.qpp.cgp.domain.bom.MaterialType') {
                                        type = '<div style="color: blue">' + i18n.getKey('SMT') + '</div>'
                                    }
                                    return type;
                                }
                            }
                        ],
                        extraListeners: {
                            //监听加载完成，加载所有子节点
                            /*   load: function () {
                                   arguments[0].ownerTree.expandAll();
                               }*/
                        }/*,
                        listeners: {
                            render: function (field) {
                                Ext.tip.QuickTipManager.init();
                                Ext.tip.QuickTipManager.register({
                                    target: 'displayMaterial',
                                    title: i18n.getKey('prompt'),
                                    text: '<font color=red>' + '选择父物料，如不选择物料则新增物料无继承物料！' + '</font>',
                                    width: 150,
                                    dismissDelay: 10000 // Hide after 10 seconds hover
                                });
                            }
                        }*/
                    }
                ]
            }

        ];
        //ok按钮
        me.bbar = ['->',
            {
                text: i18n.getKey('confirm'),
                itemId: 'confirm',
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var smtId = me.form.getComponent('displayMaterial').getValue();
                    if (me.form.isValid()) {

                        var outStore = me.outGrid.store;
                        var version = 0;
                        var currentVersion = 0;
                        outStore.each(function (record) {
                            if (record.get('mmtId') == me.mmtId && record.get('smtId') == smtId) {
                                currentVersion = record.get('version');
                                if (currentVersion >= version) {
                                    version = currentVersion;
                                }
                            }
                        });

                        me.version = version + 1;
                        JSOpen({
                            id: 'edit_mbomsbomrelationship',
                            url: path + 'partials/mmaterialprocess/mbom/view/mbomsbomrelationship/edit.html' +
                                '?&mmtId=' + me.mmtId +
                                '&smtId=' + smtId +
                                '&editOrNew=new&version=' + me.version + '&isReadOnly=false',
                            title: i18n.getKey('create') + i18n.getKey('bomrelationship'),
                            refresh: true
                        });
                        me.close();
                    }
                }
            },
            {
                text: i18n.getKey('cancel'),
                itemId: 'cancel',
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    me.close();
                }
            }
        ];
        me.callParent(arguments);
        me.form = me.down('form');
        me.listeners = {
            "render": function (page) {

            }
        };
    }
});





