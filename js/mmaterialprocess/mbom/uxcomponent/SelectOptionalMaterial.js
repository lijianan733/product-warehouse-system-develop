Ext.Loader.syncRequire(['CGP.mmaterialprocess.mbom.model.Material']);
Ext.define('CGP.mmaterialprocess.mbom.uxcomponent.SelectOptionalMaterial', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 450,
    //height: 150,
    layout: 'fit',
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.title = i18n.getKey('选择物料');
        var store1 = Ext.create('CGP.mmaterialprocess.mbom.store.Material');
        var store2 = Ext.create('CGP.mmaterialprocess.mbom.store.Material', {
            listeners: {
                'load': function (store, node, records) {
                    for (var i = 0; i < records.length; i++) {
                        var record = records[i];
                        record.set('checked', false);
                    }
                }
            }
        });
        var materialCombo = {
            name: 'material',
            xtype: 'uxtreecombohaspaging',
            fieldLabel: i18n.getKey('material'),
            itemId: 'optionalMaterial',
            store: store1,
            displayField: 'name',
            valueField: '_id',
            width: 350,
            //isObj: true,
            infoUrl: mBomApiPath + 'api/eds/materials/{id}',
            allowBlank: false,
            useRawValue: true,
            treeWidth: 450,
            selType: 'rowmodel',
            editable: false,
            extraColumn: [
                {
                    text: i18n.getKey('type'),
                    flex: 1,
                    dataIndex: 'type',
                    renderer: function (value) {
                        var type;
                        if (value == 'MaterialSpu') {
                            type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                        } else if (value == 'MaterialType') {
                            type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                        }
                        return type;
                    }

                }
            ],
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
            extraListeners: {
                load: function () {
                    
                }
            },
            rootVisible: false,
            selectChildren: false,
            canSelectFolders: true,
            multiselect: false,
            listeners: {
                change: function (comp, newValue, oldValue) {
                    var form = comp.ownerCt;
                    var excludedMaterials = form.getComponent('excludedMaterials');
                    excludedMaterials.setDisabled(false);
                    excludedMaterials.store.proxy.url = mBomApiPath + 'api/eds/materials/' + newValue._id + '/children';
                    excludedMaterials.store.load();
                    excludedMaterials.reset();
                }
            }
        };
        var excludedMaterialCombo = {
            name: 'excludedMaterials',
            xtype: 'uxtreecombohaspaging',
            fieldLabel: i18n.getKey('子物料黑名单'),
            itemId: 'excludedMaterials',
            store: store2,
            isObj: true,
            displayField: 'name',
            valueField: '_id',
            width: 350,
            useRawValue: true,
            infoUrl: mBomApiPath + 'api/eds/materials/{id}',
            //disabled: true,
            allowBlank: true,
            treeWidth: 450,
            selType: 'rowmodel',
            editable: false,
            extraColumn: [
                {
                    text: i18n.getKey('type'),
                    flex: 1,
                    dataIndex: 'type',
                    renderer: function (value) {
                        var type;
                        if (value == 'MaterialSpu') {
                            type = '<div style="color: green">' + i18n.getKey('MMU') + '</div>'
                        } else if (value == 'MaterialType') {
                            type = '<div style="color: blue">' + i18n.getKey('MMT') + '</div>'
                        }
                        return type;
                    }

                }
            ],
            rootVisible: false,
            selectChildren: false,
            canSelectFolders: true,
            multiselect: true,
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
            ]
        };
        me.items = [
            {
                xtype: 'form',
                border: false,
                padding: '10 10 0 10',
                listeners: {
                    beforerender: function (form) {

                    },
                    afterrender: function (form) {
                        if (!Ext.isEmpty(me.value)) {
                            var materialComp = form.getComponent('optionalMaterial');
                            materialComp.setInitialValue([me.value.material.idReference]);
                            var excludedMaterialIds = [];
                            if (!Ext.isEmpty(me.value.excludedMaterials)) {
                                Ext.Array.each(me.value.excludedMaterials, function (item) {
                                    excludedMaterialIds.push({_id: item.idReference, clazz: item.clazz});
                                })
                            }
                            var excludedMaterialComp = form.getComponent('excludedMaterials');
                            excludedMaterialComp.setInitialValue(excludedMaterialIds);
                        }
                    }
                },
                items: [
                    materialCombo, excludedMaterialCombo
                ]
            }
        ];
        me.bbar = ['->',
            {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                handler: function (comp) {
                    var form = me.down('form');
                    if (form.isValid()) {
                        var materialScope = {};
                        var optionalMaterial = form.getComponent('optionalMaterial').getValue();
                        var excludeds = form.getComponent('excludedMaterials').getValue();
                        materialScope.material = {
                            idReference: optionalMaterial._id,
                            clazz: optionalMaterial.clazz
                        };
                        materialScope.excludedMaterials = [];
                        Ext.Array.each(excludeds, function (item) {
                            materialScope.excludedMaterials.push({
                                idReference: item._id,
                                clazz: item.clazz
                            })
                        });
                        if (!Ext.isEmpty(me.formPanel)) {
                            me.formPanel.setFormValue(materialScope);
                        } else {
                            var optionalMaterialForm = Ext.create('CGP.mmaterialprocess.mbom.uxcomponent.OptionalMaterialForm', {
                                value: materialScope,
                                rootNode: me.rootNode,
                                optionalForm: me.optionalForm
                            });
                            me.optionalForm.add(optionalMaterialForm)
                        }
                        me.close();
                    }
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                handler: function (comp) {
                    comp.ownerCt.ownerCt.close();
                }
            }];
        me.callParent(arguments);
    }

});
