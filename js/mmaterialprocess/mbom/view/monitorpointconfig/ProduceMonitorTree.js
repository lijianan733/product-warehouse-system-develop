Ext.syncRequire([]);
Ext.define("CGP.mmaterialprocess.mbom.view.monitorpointconfig.ProduceMonitorTree", {
    extend: "Ext.tree.Panel",
    collapsible: true,
    header: false,
    layout: 'fit',
    config: {
        rootVisible: false,
        useArrows: true,
        viewConfig: {
            stripeRows: true,
            focusedItemCls: '',
            enableTextSelection: true,
            overItemCls: '',
            listeners: {
                afterrender: function (view) {
                    view.autoSizeColumn(0);

                }

            }
        }
    },
    autoScroll: true,
    children: null,

    title: i18n.getKey('produce') + i18n.getKey('monitor') + i18n.getKey('point'),
    flex: 0.47,
    rootVisible: true,
    bomName: '生产物料结构',
    selModel: {
        checkModel: 'multiple',
        mode: 'MULTI',
        selType: 'rowmodel'
    },
    bomType: 'mm',
    itemId: 'produceTree',

    JSTreeNodeToJson: function (tree, json) {
        json = json || {};
        var childNodes = tree.getRootNode();//子节点的数组

        return json;
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.monitorpointconfig.controller.Controller');
        var nodeType = {
            'com.qpp.qris.eds.domain.material.MMType': 'MaterialType',
            'com.qpp.qris.eds.domain.bomitem.CompleteMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.material.MMU': 'MaterialSpu',
            'com.qpp.cgp.domain.bom.MaterialSpu': 'MaterialSpu',
            'com.qpp.cgp.domain.bom.MaterialType': 'MaterialType',
            'com.qpp.qris.eds.domain.bomitem.UnassignedMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.OptionalMBomItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.MultiBOMItem': 'bomItem',
            'com.qpp.cgp.domain.bom.bomitem.UnassignBOMItem': 'bomItem',
            'com.qpp.qris.eds.domain.bomitem.SingleBOMItem': 'bomItem',
            'com.qpp.cgp.domain.bom.bomitem.FixedBOMItem': 'bomItem',
            'com.qpp.cgp.domain.bom.bomitem.OptionalBOMItem': 'bomItem',
            //物料决策的部分clazz
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiCondition',
            'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiNode',
            'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmNode',
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmCondition'
        };
        var icon = {
            bomItem: '../../../mbom/icon/B.png',
            MaterialType: '../../../mbom/icon/M1.png',
            MaterialSpu: '../../../mbom/icon/M1.png',
            mbiCondition: '../../../mbom/icon/D.png',
            mbiNode: '../../../mbom/icon/D.png',
            mmCondition: '../../../mbom/icon/D.png',
            mmNode: '../../../mbom/icon/D.png'
        };

        var mmtStore = Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.store.CompleteBom', {
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + me.materialId + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: me.materialId,
                clazz: 'com.qpp.qris.eds.domain.material.MMType',
                name: me.rootName,
                type: 'MaterialType',
                itemId: 'produceRoot',
                checked: false,
                icon: '../../../mbom/icon/M1.png'
            }
        });

        me.store = mmtStore;
        //me.store.filter('type', 'MaterialSpu', true, false);
        var rawData = {};
        me.store.on('load', function (store, node, records) {
            Ext.Array.each(records, function (item) {
                var type = item.get('type');
                item.set('icon', icon[nodeType[item.get('clazz')]]);
                if (nodeType[item.get('clazz')] == 'MaterialType' || nodeType[item.get('clazz')] == 'MaterialSpu') {
                    //如果是生产物料结构则是多选
                    if (me.bomType == 'mm') {
                        item.set('checked', false);
                    }
                }
            });
            Ext.each(records, function (item) {

                if ('root' != item.data._id) {
                    item.setId(item.data.parentId + '-' + item.data._id);
                }
                var currPath = item.get('_id').replace(new RegExp('-', 'g'), ',');
                if (me.getCurrConfig(me.monitorConfig, currPath)) {
                    item.set('checked', true);
                }
                item.commit();
            });
        });

        me.columns = [
            {
                xtype: 'treecolumn',
                flex: 1,
                text: i18n.getKey(me.bomName),
                dataIndex: 'displayName',
                //locked: true,
                renderer: function (value, metadata, record) {
//                    if(record.get('root')){
//                        record.set('checked', me.getCurrConfig(me.monitorConfig,me.materialId));
//                    }
                    var id = record.get('_id').split('-').pop();
                    if (Ext.isEmpty(record.get('type')) && !record.isRoot()) {
                        var bomitemType = record.get('clazz').split('.').pop();
                        return record.get("name") + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
//                        viewPoint=me.monitorEdit(curPath);
                        return record.get("name") + '<' + id + '>';
                    }

                }
            }
        ];
        me.listeners = {
            itemexpand: function (node) {
                if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                    //node.getUI().getIconEl().src="../themes/images/default/editor/edit-word-text.png";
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
                if (me.bomType == 'mm') {
                    if (!operation.node.isRoot()) {
                        var idRealArray = currentNode.get('_id').split('-');
                        var path = idRealArray.slice(1).join('/');
                        sto.proxy.url = mBomApiPath + 'api/eds/materials/' + me.materialId + '/competedTree/children?parentPath=' + path;
                        delete sto.proxy.extraParams;
                    }
                } else if (me.bomType == 'sm') {
                    var type = operation.node.get('type');
                    if (Ext.isEmpty(type) && !operation.node.isRoot()) {
                        var idRealArray = parentNode.get('_id').split('-');
                        var realId = idRealArray[idRealArray.length - 1];
                        sto.proxy.url = adminPath + 'api/materials/bomTree/{id}/children?type=bomitem&materialId=' + realId;
                        delete sto.proxy.extraParams;
                    } else {
                        sto.proxy.url = adminPath + 'api/materials/bomTree/{id}/children?type=material';
                    }
                }

            },
            checkchange: function (node, checked, eOpts) {
                var me = this;
                console.log('xxxxxxxxxxxxxxx')
                var produceMonitorFullPathPoints = me.monitorConfig.get('produceMonitorFullPathPoints');
                var produceMonitorPoints = me.monitorConfig.get('produceMonitorPoints');

                var mmPath = node.get('_id').replace(new RegExp('-', 'g'), ',');
                var simplePath = me.getSimplePath(mmPath);
                //record.set('checked', (!record.get('checked')))
                //排除重新组合
                if (checked) {
                    if (!Ext.Array.contains(produceMonitorFullPathPoints, mmPath)) {
                        produceMonitorFullPathPoints.push(mmPath);
                    }
                    if (!Ext.Array.contains(produceMonitorPoints, simplePath)) {
                        produceMonitorPoints.push(simplePath);
                    }
                } else {
                    Ext.Array.remove(produceMonitorPoints, simplePath);
                    Ext.Array.remove(produceMonitorFullPathPoints, mmPath);
                }
            }
        };
        me.callParent(arguments);

    },


    /**
     * 根据数据中的路径展开并选中树里面的节点
     * @param data
     */
    selectNode: function (data) {
        var me = this;
        if (me.rendered) {
            var isArray = Ext.isArray(data);
            if (isArray) {
                Ext.Array.each(data, function (item) {
                    item = '' + ',' + item;
                    me.selectPath(item, 'id', ',', function (success, node) {
                        node.set('checked', true)
                    });
                })
            } else {
                me.selectPath('' + ',' + data, 'id', ',');
            }
        } else {
            me.on('afterrender', function () {
                var isArray = Ext.isArray(data);
                if (isArray) {
                    Ext.Array.each(data, function (item) {
                        item = '' + ',' + item;
                        me.selectPath(item, 'id', ',', function (success, node) {
                            node.set('checked', true)
                        });
                    })
                } else {
                    me.selectPath('' + ',' + data, 'id', ',');
                }
            }, this, {
                single: true
            })
        }

    },
    /**
     * 返回树所选中节点的路径
     * @param isArray 需要的返回值是不是数组
     * @returns {Array}
     */
    getValue: function (isArray) {
        var me = this;
        var records = [];
        if (me.selModel.mode == 'MULTI') {
            records = me.getView().getChecked();
        } else {
            records = me.getSelectionModel().getSelection();
        }
        var paths = [];
        if (!Ext.isEmpty(records)) {
            if (isArray) {
                Ext.Array.each(records, function (item) {
                    var path = item.getPath('id', ',');
                    var idArray = [];
                    Ext.Array.each(path.split(','), function (itemId) {
                        if (!Ext.isEmpty(itemId)) {
                            idArray.push(itemId);
                        }
                    });
                    me.getSimplePath(idArray.join(','));
                    paths.push(idArray.join(','));
                });
                return paths;
            } else {
                var path = records[0].getPath('id', ',');
                var idArray = [];
                Ext.Array.each(path.split(','), function (itemId) {
                    if (!Ext.isEmpty(itemId)) {
                        idArray.push(itemId);
                    }
                });
                return idArray.join(',');
            }
        } else {
            return '';
        }

    },
    getSimplePath: function (path) {
        var me = this;
        var pathIdArray = path.split(',');
        var simplePathIdArr = [];
        var _id = '';
        var decisionNode = {
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': true,
            'com.qpp.qris.eds.domain.decisionNode.MBINode': true,
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': true,
            'com.qpp.qris.eds.domain.decisionNode.MMNode': true
        };
        Ext.Array.each(pathIdArray, function (pathId, index) {
            if (index != 0) {
                _id += '-' + pathId;
            } else {
                _id += pathId;
            }
            var record = me.getStore().getNodeById(_id);
            if (record && !decisionNode[record.get('clazz')]) {
                simplePathIdArr.push(pathId);
            }
        });
        return simplePathIdArr.join(',');
    },
    getCurrConfig: function (monitorConfig, currPath) {
        var produceMonitorPoints = monitorConfig.get('produceMonitorFullPathPoints');
        return Ext.Array.contains(produceMonitorPoints, currPath);
    }
});
