/**
 * Created by nan on 2019/4/23.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.BaseInfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    title: i18n.getKey('baseInfo'),
    itemId: 'baseInfoForm',
    defaults: {
        padding: '10 0 5 10'
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.xtype == 'uxtreecombohaspaging') {
                data ? item.setInitialValue([data[item.getName()]]) : null;
            } else {
                item.setValue(data ? data[item.getName()] : null);
            }
        }
    },
    initComponent: function () {
        var me = this;
        var recordId = JSGetQueryString('id');
        me.items = [
            {
                allowBlank: false,
                fieldLabel: i18n.getKey('sellMaterial'),
                itemId: 'smtId',
                name: 'smtId',
                xtype: 'uxtreecombohaspaging',
                store: Ext.create('CGP.mmaterialprocess.mbommapping.store.MaterialOnlyType', {
                    autoLoad: true,
                }),
                displayField: 'displayName',
                valueField: '_id',
                editable: false,
                //fieldStyle: recordId ? 'background-color:silver' : '',
                infoUrl: adminPath + 'api/materials/{recordId}',
                haveReset: true,
                //readOnly: recordId ? true : false,
                selectChildren: false,
                canSelectFolders: true,
                width: 380,
                multiselect: false,
                defaultColumnConfig: {
                    renderer: function (value, metadata, record) {
                        return record.get("name") + '<font color="green"><' + record.get('_id') + '></font>';
                    }
                },
                showSelectColumns: [
                    {
                        dataIndex: '_id',
                        flex: 1,
                        text: i18n.getKey('id')
                    },
                    {
                        dataIndex: 'name',
                        text: i18n.getKey('name'),
                        flex: 2
                    }
                ],
                extraColumn: [
                    {
                        text: i18n.getKey('type'),
                        flex: 1,
                        dataIndex: 'type',
                        renderer: function (value, mate, record) {
                            var type;
                            if (value == 'MaterialSpu') {
                                type = '<div style="color: green">' + i18n.getKey('SMU') + '</div>'
                            } else if (value == 'MaterialType') {
                                type = '<div style="color: blue">' + i18n.getKey('SMT') + '</div>'
                            }
                            return type;
                        }

                    }
                ]
            },
            {
                fieldLabel: i18n.getKey('manufactureMaterial'),
                allowBlank: false,
                itemId: 'mmtId',
                name: 'mmtId',
                xtype: 'uxtreecombohaspaging',
                displayField: 'displayName',
                valueField: '_id',
                editable: false,
                fieldStyle: recordId ? 'background-color:silver' : '',
                readOnly: recordId ? true : false,
                haveReset: true,
                infoUrl: mBomApiPath + 'api/eds/materials/{recordId}',
                store: Ext.create('CGP.mmaterialprocess.mbom.store.MaterialOnlyType', {
                    listeners: {
                        load: function (store, node, records) {
                            store.ownerTree.expandAll();
                        }
                    }
                }),
                selectChildren: false,
                canSelectFolders: true,
                width: 380,
                multiselect: false,
                listeners: {
                    change: function (gridfield, newValue, oldValue) {
                        var contextVariablesGrid = me.ownerCt.getComponent('contextVariablesGrid');
                        if (contextVariablesGrid.rendered) {//已经渲染才处理
                            contextVariablesGrid.store.proxy.data = [];
                            contextVariablesGrid.loadOuterContext();
                        }
                    }
                },
                defaultColumnConfig: {
                    renderer: function (value, metadata, record) {
                        return record.get("name") + '<font color="green"><' + record.get('_id') + '></font>';
                    }
                },
                showSelectColumns: [
                    {
                        dataIndex: '_id',
                        flex: 1,
                        text: i18n.getKey('id')
                    },
                    {
                        dataIndex: 'name',
                        text: i18n.getKey('name'),
                        flex: 2
                    }
                ],
                extraColumn: [
                    {
                        text: i18n.getKey('type'),
                        flex: 1,
                        dataIndex: 'type',
                        renderer: function (value, mate, record) {
                            var type;
                            if (value == 'MaterialSpu') {
                                type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                            } else if (value == 'MaterialType') {
                                type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                            }
                            return type;
                        }

                    }
                ]
            },
            {
                fieldLabel: i18n.getKey('description'),
                xtype: 'textfield',
                width: 380,
                allowBlank: false,
                itemId: 'description',
                name: 'description'
            }
        ]
        me.callParent();
    }

})

