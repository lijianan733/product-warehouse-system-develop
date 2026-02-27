Ext.Loader.syncRequire([
    'Ext.ux.form.GridField',
    'CGP.mmaterialprocess.mbom.model.BomItem',
    'CGP.mmaterialprocess.mbom.model.RtType',
    'CGP.mmaterialprocess.mbom.view.MaterialCategoryGridField'
]);
Ext.define('CGP.mmaterialprocess.mbom.view.AddMaterialWin', {

    extend: 'Ext.window.Window',
    //autoScroll: true,
    //layout: 'fit',
    modal: true,
    layout: 'fit',
    treePanel: null,
    initComponent: function () {
        var me = this;
        me.title = i18n.getKey('addMaterial');
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        if (!Ext.isEmpty(me.rtTypeNode)) {
            var rtTypeStore = Ext.create('CGP.mmaterialprocess.mbom.store.RtType', {
                root: me.rtTypeNode
            });
        }
        var rtTypeAllowBlank;
        if (Ext.isEmpty(me.parentData)) {
            rtTypeAllowBlank = true;
        } else {
            var parentRtType = me.parentData.rtType;
            rtTypeAllowBlank = Ext.isEmpty(parentRtType);
        }

        var rtType = {
            name: 'rtType',
            xtype: 'uxtreecombohaspaging',
            fieldLabel: i18n.getKey('rtType'),
            itemId: 'rtType',
            store: rtTypeStore ? rtTypeStore : Ext.create('CGP.mmaterialprocess.mbom.store.RtType'),
            displayField: 'name',
            valueField: '_id',
            editable: false,
            haveReset: true,
            rootVisible: me.rtTypeNode != null,
            selectChildren: false,
            canSelectFolders: true,
            allowBlank: rtTypeAllowBlank,
            width: 450,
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
            ]
        };

        var displayType = {
            MaterialSpu: 'MMU',
            MaterialType: 'MMT'
        };
        me.items = [
            {
                xtype: 'form',
                border: false,
                padding: 10,
                width: 600,
                autoScroll: true,
                height: 400,
                defaults: {
                    width: 450
                },
                items: [
                    {
                        xtype: 'textfield',
                        itemId: 'type',
                        value: me.materialType,
                        hidden: true,
                        fieldStyle: 'background-color:silver',
                        fieldLabel: i18n.getKey('type'),
                        name: 'type',
                        readOnly: true
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'displayType',
                        value: displayType[me.materialType],
                        hidden: true,
                        name: 'displayType',
                        readOnly: true
                    },
                    {
                        xtype: 'textfield',
                        itemId: 'name',
                        name: 'name',
                        allowBlank: false,
                        fieldLabel: i18n.getKey('name')
                    },
                    {
                        fieldLabel: i18n.getKey('unit'),
                        xtype: 'textfield',
                        name: 'unit',
                        itemId: 'unit'
                    },
                    /*{
                        xtype: 'textfield',
                        itemId: 'code',
                        allowBlank: false,
                        name: 'code',
                        fieldLabel: i18n.getKey('code')
                    },*/
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('status'),
                        name: 'state',
                        editable: false,
                        value: 'Ineffective',
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', {name: 'value', type: 'string'}],
                            data: [
                                {name: '未使用', value: 'Ineffective'},
                                {name: '正在使用', value: 'Effective'},
                            ]
                        }),
                        queryMode: 'local',
                        displayField: 'name',
                        valueField: 'value',
                        allowBlank: false,
                        itemId: 'state'
                    },
                    {
                        xtype: 'combo',
                        fieldLabel: i18n.getKey('isVirtual'),
                        name: 'isVirtual',
                        editable: false,
                        store: Ext.create('Ext.data.Store', {
                            fields: ['name', {name: 'value', type: 'boolean'}],
                            data: [
                                {name: '是', value: true}
                                ,
                                {name: '否', value: false}
                            ]
                        }),
                        queryMode: 'local',
                        displayField: 'name',
                        valueField: 'value',
                        allowBlank: false,
                        itemId: 'isVirtual'
                    },
                    rtType,
                    {
                        xtype: 'valueexfield',
                        name: 'type_valueEx',
                        itemId: 'type_valueEx',
                        fieldLabel: i18n.getKey('type'),
                        allowBlank: false,
                        diyValueExInputConfig: {
                            xtype: 'combo',
                            editable: true,
                            displayField: 'display',
                            valueField: 'value',
                            allowBlank: false,
                            store: {
                                xtype: 'store',
                                fields: [
                                    'value', 'display'
                                ],
                                data: [
                                    {
                                        value: 'Product', display: 'Product'
                                    },
                                    {
                                        value: 'NonProduct', display: 'NonProduct'
                                    }
                                ]
                            },
                        },
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'String',
                                clazz: 'com.qpp.cgp.value.ConstantValue',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: false
                            }
                        }
                    },
                    {
                        xtype: 'materialCategoryGridField'
                    },
                    {
                        fieldLabel: i18n.getKey('description'),
                        xtype: 'textarea',
                        name: 'description',
                        itemId: 'description'
                    }
                ]
            }
        ];
        me.bbar = [{
            xtype: 'button',
            text: i18n.getKey('lastStep'),
            iconCls: 'icon_previous_step',
            hidden: Ext.isEmpty(me.selectTypeWin),
            handler: function () {
                me.destroy();
            }
        }, '->', {
            xtype: 'button',
            text: i18n.getKey('confirm'),
            iconCls: 'icon_add',
            handler: function () {
                var win = this.ownerCt.ownerCt;
                me.confirmValue(me.parentData, win)
            }
        }, {
            xtype: 'button',
            text: i18n.getKey('cancel'),
            iconCls: 'icon_cancel',
            handler: function () {
                me.close();
                me.selectTypeWin.close();
            }
        }];
        me.listeners = {
            'beforerender': function (window) {
                var bomItem = Ext.create("Ext.ux.form.GridField", {
                    name: 'childItems',
                    activeError: '提示：</br>(1)MMU的bomItem只允许存在完备件.</br>(2)MMU的bomItem完备件只允许选择MMU为关联物料.',
                    msgTarget: 'under',
                    width: 850,
                    gridConfig: {
                        selModel: new Ext.selection.RowModel({
                            mode: 'MULTI'
                        }),
                        store: Ext.create("CGP.mmaterialprocess.mbom.store.BomItem", {
                            data: me.parentData == null ? [] : me.parentData.childItems
                        }),
                        minHeight: 200,
                        width: 740,
                        columns: [
                            {
                                xtype: 'componentcolumn',
                                itemId: "buttonColumn",
                                width: 120,
                                sortable: false,
                                renderer: function (value, metaData, record, rowIndex, colIndex, store) {
                                    /*var materialType = me.data.type;
                                     var isLeaf = me.data.isLeaf;*/
                                    var type = record.get('type');
                                    var buttonText;
                                    if (type == 'OptionalMBomItem' || type == 'ReplacableMBomItem') {
                                        buttonText = 'deployFixed';
                                    } else if (type == 'UnassignedMBOMItem') {
                                        buttonText = 'createFixed';
                                    } else if (type == 'CompleteMBomItem') {
                                        buttonText = 'anewRelatedMaterial'
                                    }
                                    //if(clazz != 'CompleteMBomItem' && isLeaf == true){
                                    return new Ext.button.Button({
                                        text: i18n.getKey(buttonText),
                                        itemId: 'button',
                                        handler: function () {
                                            if (buttonText == 'deployFixed') {
                                                controller.deployFixed(store, record, rowIndex, 'MaterialSpu');
                                            } else if (buttonText == 'createFixed') {
                                                controller.createFixed(store, record, rowIndex, 'MaterialSpu');
                                            } else if (buttonText == 'anewRelatedMaterial') {
                                                controller.anewRelatedMaterial(store, record, rowIndex, me.parentData)
                                            }
                                        }
                                    });
                                    //}

                                }
                            },
                            {
                                dataIndex: 'name',
                                text: i18n.getKey('name'),
                                width: 120,
                                itemId: 'name'
                            },
                            {
                                dataIndex: 'itemMaterial',
                                text: i18n.getKey('itemMaterial'),
                                width: 120,
                                itemId: 'itemMaterial',
                                renderer: function (v, record) {
                                    return v['_id'];
                                }
                            },
                            {
                                dataIndex: 'clazz',
                                text: i18n.getKey('type'),
                                width: 150,
                                itemId: 'clazz',
                                renderer: function (value) {
                                    return value.split('.').pop();
                                }
                            }
                        ]
                    },
                    fieldLabel: i18n.getKey('bomItem'),
                    itemId: 'bomItem'
                });
                var form = window.down('form');
                if (me.materialType === 'MaterialSpu' && me.parentData) {
                    form.add(bomItem);
                }

            },
            close: function () {
                if (me.selectTypeWin) {
                    me.selectTypeWin.close();
                }
            }
        };
        me.callParent(arguments);
    },
    confirmValue: function (parentData, win) {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        var form = win.down('form');
        if (form.isValid()) {
            var data = {};
            for (var i = 0; i < form.items.items.length; i++) {
                var item = form.items.items[i];
                if (item.xtype == 'gridfield') {
                    data[item.getName()] = item.getSubmitValue();
                } else if (item.xtype == 'materialCategoryGridField') {
                    data[item.getName()] = item.getSubmitValue();
                } else {
                    data[item.getName()] = item.getValue();
                }
            }
            var rtTypeId = data.rtType;
            //var spuRtTypeId = data.spuRtType;
            /*   data.category = {
                   idReference: data.category,
                   clazz: 'com.qpp.qris.eds.domain.category.MaterialCategory'
               };*/
            if (parentData) {
                data.parent = {
                    clazz: 'com.qpp.qris.eds.domain.material.MMType',
                    idReference: parentData._id
                };
                if (data.type == 'MaterialType') {
                    if (parentData.childItems) {
                        data.childItems = parentData.childItems
                    } else {
                        data.childItems = []
                    }
                }

                if (data.type == 'MaterialType') {
                    data.clazz = 'com.qpp.qris.eds.domain.material.MMType'
                } else if (data.type == 'MaterialSpu') {
                    data.clazz = 'com.qpp.qris.eds.domain.material.MMU'
                }
                if (!Ext.isEmpty(data.rtType)) {
                    data.rtType = {
                        idReference: data.rtType,
                        clazz: domainObj['RtType']
                    };
                    var rtObjectData = {
                        "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                        "rtType": {
                            "idReference": rtTypeId,
                            "clazz": "com.qpp.cgp.domain.bom.attribute.RtType"
                        }
                    };
                    if (parentData.rtObject) {
                        rtObjectData.objectJSON = parentData.rtObject.objectJSON;
                        data.rtObject = rtObjectData;
                    } else {
                        rtObjectData.objectJSON = {};
                        data.rtObject = rtObjectData;
                    }
                } else {
                    delete data.rtType;
                }

            } else {
                if (data.type == 'MaterialType') {
                    data.clazz = 'com.qpp.qris.eds.domain.material.MMType';
                    data.childItems = [];
                } else if (data.type == 'MaterialSpu') {
                    data.clazz = 'com.qpp.qris.eds.domain.material.MMU'
                }

                if (!Ext.isEmpty(data.rtType)) {
                    data.rtType = {
                        idReference: data.rtType,
                        clazz: domainObj['RtType']
                    };
                    var rtObjectData = {
                        "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                        "rtType": {
                            "idReference": rtTypeId,
                            "clazz": "com.qpp.cgp.domain.bom.attribute.RtType"
                        }
                    };
                    rtObjectData.objectJSON = {};
                    data.rtObject = rtObjectData;
                } else {
                    delete data.rtType;
                }
            }
            confirmAddMaterial();

            function confirmAddMaterial() {
                if (data.type == 'MaterialSpu') {
                    var typeArray = [];
                    var unBomItem = [];
                    Ext.Array.each(data.childItems, function (item) {
                        if (item.material) {
                            if (item.material.clazz == 'com.qpp.qris.eds.domain.material.MMType') {
                                typeArray.push(item.name);
                            }
                        }
                        if (item.clazz != 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                            unBomItem.push(item.name);
                        }
                    });
                    if (Ext.isEmpty(unBomItem)) {
                        if (Ext.isEmpty(typeArray)) {
                            if (!me.gridStore) {
                                me.gridStore = null;
                            }
                            data.type = data.type_valueEx;
                            controller.addMaterial(data, win, me.parentNode, me.selectTypeWin, me.gridStore)
                        } else {
                            Ext.Msg.alert('提示', 'bomItem名称为：' + typeArray.join(',') + '的关联物料的Type为MMT,请重新选择关联物料！')
                        }
                    } else {
                        Ext.Msg.alert('提示', '名称为：' + unBomItem.join(',') + '的bomItem需要配置为完备件！')
                    }
                } else {
                    if (!me.gridStore) {
                        me.gridStore = null;
                    }
                    data.type = data.type_valueEx;
                    controller.addMaterial(data, win, me.parentNode, me.selectTypeWin, me.gridStore)
                }
            }
        }
    }
});
