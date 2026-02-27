/**
 * Created by nan on 2019/5/7.
 * 选择了MappingOperatorType为MBIMappingOperator类型后
 * 选择BMI的弹窗
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.SelectMBIIemWindow', {
    extend: 'Ext.window.Window',
    constrain: true,
    modal: true,
    width: 350,
    border: false,
    height: 150,
    layout: 'fit',
    lastStepWin: [],//上一步的窗口
    grid: null,
    mappingType: null,//上一步选择的映射类型
    title: i18n.getKey('select') + i18n.getKey('MBIItem'),
    initComponent: function () {
        var me = this;
        var mmtId = null;
        var baseForm = me.grid.ownerCt.getComponent('baseInfoForm');
        me.mmtId = mmtId = baseForm.getComponent('mmtId').selectedRecords[0].getId();
        var materialName = baseForm.getComponent('mmtId').selectedRecords[0].get('name');
        me.controller = controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
        var nodeType = {
            'com.qpp.qris.eds.domain.material.MMType': 'MaterialType',
            'com.qpp.qris.eds.domain.material.MMU': 'MaterialSpu',
            'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem': 'bomItem',//待定
            'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem': 'bomItem',//可选
            'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem': 'bomItem',//完备
            'com.qpp.qris.eds.domain.bomitem.MultiBOMItem': 'bomItem',//多个
            'com.qpp.qris.eds.domain.bomitem.SingleBOMItem': 'bomItem',//单个
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiCondition',
            'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiNode',
            'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmNode',
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmCondition'
        };
        var icon = {
            bomItem: '../mbom/icon/B.png',
            MaterialType: '../mbom/icon/M1.png',
            MaterialSpu: '../mbom/icon/M1.png',
            mbiCondition: '../mbom/icon/D.png',
            mbiNode: '../mbom/icon/D.png',
            mmCondition: '../mbom/icon/D.png',
            mmNode: '../mbom/icon/D.png'
        };
        var completeTreeStore = Ext.create('CGP.mmaterialprocess.mbommapping.store.CompleteBom', {
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + mmtId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: mmtId,
                name: materialName
            }
        });
        completeTreeStore.on('load', function (store, node, records) {
            console.log('aaa')
            Ext.Array.each(records, function (item) {
                var clazz = item.get('clazz');
                if (clazz == 'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem'
                    || clazz == 'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem'
                    || clazz == 'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem') {
                    node.removeChild(item);
                }
            });
            Ext.Array.each(records, function (item) {
                item.set('icon', icon[nodeType[item.get('clazz')]]);
            });
            Ext.each(records, function (item) {
                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                    item.set('id', item.data._id);
                    item.commit();
                }
                if (/BOMItem/i.test(item.get('clazz'))) {//处理展开只到BOMItem节点,i表示忽略大小写
                    item.set('leaf', true);
                }
            });
        });
        var MBIId = Ext.widget('treecombo', {
            name: 'mbiId',
            itemId: 'mbiId',
            width: 300,
            editable: false,
            autoScroll: true,
            fieldLabel: i18n.getKey('produce') + i18n.getKey('BOMItem'),
            allowBlank: false,
            valueField: 'id',
            treeWidth: 450,
            displayField: 'displayName',
            //multiSelect: false,
            multiselect: false,//卧槽，是小写的配置
            store: completeTreeStore,
            extraListeners: {
                beforeselect: function () {
                    
                    if (/BOMItem/i.test(arguments[1].getData().clazz)) {//处理展开只到BOMItem节点,i表示ignore，忽略大小写
                        return true;
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), '只能选择BOMitem类型节点');
                        return false;
                    }
                },
                itemexpand: function (node) {
                    if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                    }
                    //更改当前节点下的所有子节点的图标
                    for (var i = 0, len = node.childNodes.length; i < len; i++) {
                        var curChild = node.childNodes[i];
                        var type = curChild.get('clazz');
                        curChild.set('icon', icon[nodeType[type]]);
                    }
                },
                beforeload: function (sto, operation, e) {
                    var currentNode = operation.node;
                    var clazz;
                    if (operation.node.raw) {
                        clazz = operation.node.raw.clazz;
                    }
                    var parentNode = operation.node.parentNode;
                    if (!operation.node.isRoot()) {
                        var idRealArray = currentNode.get('_id').split('-');
                        var path = idRealArray.slice(1).join('/');
                        sto.proxy.url = mBomApiPath + 'api/eds/materials/' + mmtId + '/competedTree/children?parentPath=' + path;
                        delete sto.proxy.extraParams;
                    }
                }
            },
            listeners: {},
            defaultColumnConfig: {
                xtype: 'treecolumn',
                text: i18n.getKey('name'),
                width: '100%',
                dataIndex: 'displayName',
                //locked: true,
                renderer: function (value, metadata, record) {
                    var id = record.get('_id').split('-').pop();
                    if (Ext.isEmpty(record.get('type')) && !record.isRoot()) {
                        var bomitemType = record.get('clazz').split('.').pop();
                        return record.get("displayName") + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
                        return record.get("displayName") + '<' + id + '>';
                    }
                }
            }
        });
        var form = Ext.create('Ext.form.Panel', {
            border: false,
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            items: [
                MBIId
            ]
        });
        me.items = [form];
        me.bbar = [
            {
                xtype: 'button',
                text: i18n.getKey('lastStep'),
                iconCls: 'icon_previous_step',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.close();

                }
            },
            '->',
            {
                xtype: 'button',
                text: i18n.getKey('nextStep'),
                iconCls: 'icon_next_step',//下一步
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var mibIdField = form.getComponent('mbiId');
                        var mbiId = mibIdField.getValue();
                        var mbiPath = mibIdField.tree.getSelectionModel().getSelection()[0].data._id;
                        var mbiClazz = mibIdField.tree.getSelectionModel().getSelection()[0].data.clazz;
                        mbiPath = mbiPath.replace(mmtId, '');
                        mbiPath = mbiPath.replace(/-/g, '/');
                        var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
                        var mbiScopeTypeArray = controller.getBomItemMaterialScopeType(mmtId, mbiPath);
                        var mbomItem = mibIdField.tree.getSelectionModel().getSelection()[0].data;
                        var editMappingOperatorValueWindow = Ext.create('CGP.mmaterialprocess.mbommapping.view.CreateMappingOperatorValueWindow', {
                            lastStepWin: [win.lastStepWin, win],
                            mappingType: win.mappingType,
                            grid: win.grid,
                            mbiPath: mbiPath,
                            mbiId: mbiId,
                            mbiClazz: mbomItem.clazz,
                            mbiScopeTypeArray: mbiScopeTypeArray
                        });
                        editMappingOperatorValueWindow.show();
                    }

                }
            }, {
                xtype: 'button',
                iconCls: 'icon_cancel',
                text: i18n.getKey('cancel'),
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    win.lastStepWin.close();
                    win.close();
                }

            }];
        me.callParent();
    }
})
