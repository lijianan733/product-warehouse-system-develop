Ext.define('CGP.mmaterialprocess.mbom.viewreadonly.information.views.CreateFixedWin', {
    extend: 'Ext.window.Window',
    modal: true,
    width: 450,
    //height: 150,
    layout: 'fit',
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.controller.Controller');
        me.title = i18n.getKey('deployFixed');
        var materialArray = me.record.get('optionalMaterials');
        materialArray.push(me.record.get('itemMaterial'));
        var materialCombo = {
            name: 'displayMaterial',
            xtype: 'materialtreecombo',
            fieldLabel: i18n.getKey('itemMaterial'),
            itemId: 'displayMaterial',
            store: Ext.create('CGP.mmaterialprocess.mbom.store.Material'),
            displayField: 'name',
            valueField: '_id',
            width: 350,
            allowBlank: false,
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
            extraListeners: {
                itemexpand: {
                    fn: function (node) {
                        var idArray = [];
                        Ext.Array.each(materialArray, function (item) {
                            idArray.push(item.id);
                        });
                        if (!Ext.Array.contains(idArray, node.get('id')) && node.get('isLeaf') == false && (node.parentNode ? node.parentNode == 'root' : true)) {
                            me.down('form').getComponent('displayMaterial').tree.filterByArray(materialArray, 'id');
                        }

                    },
                    buffer: 1500
                },
                beforeitemclick: function (view, record) {
                    if (me.materialType == 'MaterialSpu') {
                        if (record.get('type') == 'MaterialType') {
                            Ext.Msg.alert('提示', '请选择类型为MMU的物料!');
                            return false;
                        }
                    }
                }
            },
            rootVisible: false,
            selectChildren: false,
            canSelectFolders: true,
            multiselect: false,

            listeners: {
                //展开时显示选中状态
                expand: function (field) {
                    var recursiveRecords = [];

                    function recursivePush(node, setIds) {
                        addRecRecord(node);
                        node.eachChild(function (nodesingle) {
                            if (nodesingle.hasChildNodes() == true) {
                                recursivePush(nodesingle, setIds);
                            } else {
                                addRecRecord(nodesingle);
                            }
                        });
                    };

                    function addRecRecord(record) {
                        for (var i = 0, j = recursiveRecords.length; i < j; i++) {
                            var item = recursiveRecords[i];
                            if (item) {
                                if (item.getId() == record.getId()) return;
                            }
                        }
                        if (record.getId() <= 0) return;
                        recursiveRecords.push(record);
                    };
                    var node = field.tree.getRootNode();
                    recursivePush(node, false);
                    Ext.each(recursiveRecords, function (record) {
                        var id = record.get(field.valueField);
                        if (field.getValue() == id && !Ext.isEmpty(field.getValue())) {
                            field.tree.getSelectionModel().select(record);
                        }
                    });
                },
                afterrender: function (comp) {
                    //comp.tree.expandAll();
                }
            }
        };
        me.items = [{
            xtype: 'form',
            border: false,
            padding: '10 10 0 10',
            listeners: {
                beforerender: function (form) {
                    for (var i = 0; i < me.fixedCount; i++) {
                        var materialTreeCombo = new Object(materialCombo);
                        materialTreeCombo.itemId = 'itemMaterial' + (i + 1);
                        materialTreeCombo.name = 'itemMaterial' + (i + 1);
                        materialTreeCombo.fieldLabel = i18n.getKey('itemMaterial') + ' ' + (i + 1);
                        form.add(materialTreeCombo);
                    }
                }
            },
            items: []
        }];
        me.listeners = {
            close: function () {
                me.numberWin.close();
            }
        },
            me.bbar = ['->', {
                xtype: 'button',
                text: i18n.getKey('lastStep'),
                handler:
                    function (comp) {
                        me.destroy();
                    }
            }, {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                handler: function (comp) {
                    var form = me.down('form');
                    if (form.isValid()) {
                        me.store.removeAt(me.rowIndex);
                        var newRecord = new Object(me.record.data);
                        var name = me.record.data.name;
                        var gridStore;
                        delete newRecord.optionalMaterials;
                        delete newRecord.min;
                        delete newRecord.max;
                        delete newRecord.range;
                        newRecord.clazz = 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem';
                        var FixedBOMItemGridStore = Ext.data.StoreManager.getByKey('FixedBOMItemGridStore');
                        if (Ext.isEmpty(FixedBOMItemGridStore)) {
                            gridStore = me.store;
                        } else {
                            gridStore = FixedBOMItemGridStore;
                        }
                        for (var i = 0; i < me.fixedCount; i++) {
                            (function (j) {
                                /*newRecord.name = name+'_'+(j+1);
                                newRecord.clazz = 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem';
                                var compon = form.getComponent('itemMaterial'+(j+1));*/
                                var mask = me.setLoading('正在生成完备件，请等待！');
                                var bomItemId = JSGetCommonKey(false);
                                if (bomItemId) {
                                    var bomItemId = bomItemId;
                                    var bomItemIdStr = bomItemId.toString();
                                    newRecord.name = name + '_' + (j + 1);
                                    newRecord.clazz = 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem';
                                    var compon = form.getComponent('itemMaterial' + (j + 1));
                                    newRecord.itemMaterial = {
                                        _id: compon.getValue(),
                                        clazz: domainObj.MaterialSpu,
                                        idReference: 'Material'
                                    };
                                    newRecord._id = bomItemIdStr;
                                    gridStore.add(newRecord);
                                    if (j == me.fixedCount - 1) {
                                        mask.hide();
                                        me.close();
                                    }
                                }
                            })(i);
                        }
                        //me.close();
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
