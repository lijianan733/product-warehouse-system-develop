Ext.syncRequire([]);
Ext.define("CGP.mmaterialprocess.mbom.view.monitorpointconfig.monitorpointview", {
    extend: "Ext.tree.Panel",
    region: 'center',
    collapsible: true,
    header: false,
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

    title: i18n.getKey('ecommerce') + i18n.getKey('feedback') + i18n.getKey('point'),
    flex: 0.47,
    rootVisible: true,
    bomName: '生产物料结构',
    selModel: {
        checkModel: 'multiple',
        mode: 'MULTI',
        selType: 'rowmodel'
    },
    bomType: 'mm',
    itemId: 'monitorViewTree',
    ecomMaterialPath: null,//为那个物料路径配置一套反馈点，完整路径
    JSTreeNodeToJson: function (tree, json) {
        json = json || {};
        var childNodes = tree.getRootNode();//子节点的数组

        return json;
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.monitorpointconfig.controller.Controller');

        var mmtStore = Ext.create('CGP.mmaterialprocess.mbom.view.bomtree.store.CompleteBom', {
            proxy: {
                type: 'treerest',
                url: mBomApiPath + 'api/eds/materials/' + me.monitorConfig.get('mmId') + '/competedTree/children',
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            root: {
                _id: me.monitorConfig.get('mmId'),
                name: me.rootName,
                clazz: 'com.qpp.qris.eds.domain.material.MMType',
                type: 'MaterialType',
                //checked: false,
                icon: '../../../mbom/icon/M1.png'
            },
            listeners: {
                'load': me.treeLoad
            }
        });
        me.store = mmtStore;
        //me.store.filter('type', 'MaterialSpu', true, false);
        var rawData = {};

        me.columns = [
            {
                xtype: 'treecolumn',
                width: 500,
                text: i18n.getKey(me.bomName),
                dataIndex: 'displayName',
                //locked: true,
                renderer: function (value, metadata, record) {
                    var id = record.get('_id').split('-').pop();
                    if (Ext.isEmpty(record.get('type')) && !record.isRoot()) {
                        var bomitemType = record.get('clazz').split('.').pop();
                        return record.get("name") + '(' + '<front style="color: green">' + i18n.getKey(bomitemType) + '</front>' + ')' + '<' + id + '>';
                    } else if (!Ext.isEmpty(record.get('type')) || record.isRoot()) {
//                        viewPoint=me.monitorEdit(curPath);
                        return record.get("name") + '<' + id + '>';
                    }
                }
            },
            {
                xtype: 'componentcolumn',
                width: 500,
                text: i18n.getKey('monitorPointView'),
                dataIndex: 'RtObjectId',
                renderer: function (value, metadata, record) {
                    if (me.getNodeType(record) == 'MaterialType' || me.getNodeType(record) == 'MaterialSpu') {
                        var curPath = record.get('_id').replace(new RegExp('-', 'g'), ',');
                        var rtobjId = record.get('RtObjectId');
                        if (record.get('root')) {
                            rtobjId = me.getFeedback(me.monitorConfig, me.ecomMaterialPath, me.monitorConfig.get('mmId'));
                        }
                        //如果是外围路径ecomMaterialPath上的节点，就可以配置监控点
                        if (me.ecomMaterialPath.indexOf(curPath) > -1) {
                            var result = {
                                xtype: 'fieldcontainer',
                                layout: 'hbox',
                                fieldDefaults: {
                                    margin: '0 0 0 10'
                                },
                                items: []
                            };
                            if (Ext.isEmpty(rtobjId)) {
                                result.items.push({
                                    xtype: 'displayfield',
                                    value: i18n.getKey('hadnotConfig')
                                });
                            } else {
                                result.items.push({
                                    xtype: 'displayfield',
                                    value: '<a href="#" style="color: blue" class="delete-view" )>' + i18n.getKey('delete') + i18n.getKey('config') + '</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByClassName('delete-view')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                //var mask = me.setLoading();
                                                var ecomMonitors = me.monitorConfig.get('ecommerceMonitorPoints');
                                                var curEcomMonitor = ecomMonitors.find(function (ecom) {
                                                    return ecom.content._id == rtobjId;
                                                });
                                                if (curEcomMonitor) {
                                                    Ext.Msg.confirm('confirm', 'Confirm to delete?', function (btn) {
                                                        if (btn == 'yes') {
                                                            controller.deleteRtObject(me.monitorConfig, curEcomMonitor, me);
                                                        }
                                                    });
                                                }
                                            });
                                        }
                                    }
                                });
                            }
                            result.items.push({
                                xtype: 'displayfield',
                                value: '<a href="#" style="color: blue" class="add-view")>' + i18n.getKey('feedback') + i18n.getKey('point') + i18n.getKey('config') + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByClassName('add-view')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function (event, el, eOpts) {
                                            var simplePath = me.getSimplePath(curPath);
                                            //外围路径
                                            controller.openRtObject(simplePath, me, record, me.ecomNode);
                                        });
                                    }
                                }
                            });
                            return result;
                        } else {
                            return null;
                        }
                    } else {
                        return null;
                    }
                }
            }
        ];
        me.listeners = {
            select: function (view, record, index, eOpts) {
                /*    var type = record.get('type');
                 if (Ext.isEmpty(type)) {
                 me.getSelectionModel().deselect(record);
                 }*/

            },

            itemexpand: function (node) {
                if (node.childNodes.length > 0) {//展开节点时，更改父节点图标样式
                    //node.getUI().getIconEl().src="../themes/images/default/editor/edit-word-text.png";
                }
                //更改当前节点下的所有子节点的图标
                for (var i = 0, len = node.childNodes.length; i < len; i++) {
                    var curChild = node.childNodes[i];
                    var type = curChild.get('clazz');
                    curChild.set('icon', me.getIcon(curChild));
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
                        sto.proxy.url = mBomApiPath + 'api/eds/materials/' + me.monitorConfig.get('mmId') + '/competedTree/children?parentPath=' + path;
                        delete sto.proxy.extraParams;
                    } else {
                        sto.proxy.url = mBomApiPath + 'api/eds/materials/' + me.monitorConfig.get('mmId') + '/competedTree/children';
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
            afterrender: function (el, eOpts) {
                var ecomParent = me.ecomMaterialPath.substring(0, me.ecomMaterialPath.lastIndexOf(','));
                me.expandPath("," + ecomParent, 'id', ',');
            }
//            checkchange:function(node,checked,eOpts ){
//                var curPath=node.get('_id').replace(new RegExp('-','g'),',');
//                var ecomMonitors = me.monitorConfig.get('ecommerceMonitorPoints');
//                if(checked) {
//                    controller.openRtObject(curPath, me.monitorConfig,me.ecomMaterialPath);
//                }
//                else{
//                    var curEcomMonitor=ecomMonitors.find(function(ecom){ecom.content.objectJSON.materialPath==curPath});
//                    if(curEcomMonitor){
//                        Ext.Msg.confirm('confirm','Confirm to delete?');
//                        controller.deleteRtObject(ecomMonitors,curEcomMonitor);
//                    }
//
//                }
//            },
//            itemclick:function(view, record, item,index,e,eOpts){
//                var curPath=record.get('_id').replace(new RegExp('-','g'),',');
//                if(record.get('RtObjectId')){
//                    controller.openRtObject(curPath, me.monitorConfig,me.ecomMaterialPath,record.get('RtObjectId'));
//                }
//            }
        };
        //me.expandPath(me.ecomMaterialPath.replace(new RegExp(',','g'),'/'));
        me.callParent(arguments);

    },

    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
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
            } else if (Ext.isEmpty(record)) {
                //因为改处的树结构还未加载完全，其实是用的是上一步的树结构
                simplePathIdArr.push(pathId);
            } else {
                //只有明确是决策树的才去除
            }
        });
        return simplePathIdArr.join(',');
    },
    getIcon: function (item) {
        var me = this;
        var icon = {
            bomItem: '../../../mbom/icon/B.png',
            MaterialType: '../../../mbom/icon/M1.png',
            MaterialSpu: '../../../mbom/icon/M1.png',
            mbiCondition: '../../../mbom/icon/D.png',
            mbiNode: '../../../mbom/icon/D.png',
            mmCondition: '../../../mbom/icon/D.png',
            mmNode: '../../../mbom/icon/D.png'
        };
        return icon[me.getNodeType(item)]
    },
    getNodeType: function (item) {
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
            'com.qpp.qris.eds.domain.decisionNode.MBICondition': 'mbiCondition',
            'com.qpp.qris.eds.domain.decisionNode.MBINode': 'mbiNode',
            'com.qpp.qris.eds.domain.decisionNode.MMNode': 'mmNode',
            'com.qpp.qris.eds.domain.decisionNode.MMCondition': 'mmCondition'
        };
        return nodeType[item.get('clazz')];
    },
    getFeedback: function (monitorConfig, ecomMaterialPath, currPath) {
        var me = this;
        var simpleSubPath = me.getSimplePath(currPath);
        var monitorPoint = monitorConfig.get('ecommerceMonitorPoints').find(function (item) {
            //匹配外围路径和内部路径
            return item.materialFullPath == ecomMaterialPath
                && item.content
                && item.content.objectJSON
                && item.content.objectJSON.materialPath == simpleSubPath
        });
        if (monitorPoint) {
            return monitorPoint.content._id;
        } else {
            return null;
        }
    },
    treeLoad: function (store, node, records) {
        var me = this.ownerTree;
        Ext.Array.each(records, function (item) {
            var type = item.get('type');
            item.set('icon', me.getIcon(item));

        });
        var ecomParent = me.ecomMaterialPath.substring(0, me.ecomMaterialPath.lastIndexOf(','));
        Ext.each(records, function (item) {
            if ('root' != item.data._id) {
                item.setId(item.data.parentId + '-' + item.data._id);
            }
            var currPath = item.get('_id').replace(new RegExp('-', 'g'), ',');

            item.set('RtObjectId', me.getFeedback(me.monitorConfig, me.ecomMaterialPath, currPath));
            /*if (ecomParent.indexOf(currPath) >-1 ) {
                item.set('expanded',true);
            }*/
            if (ecomParent == currPath) {
                me.ecomNode = item;
            }
            item.commit();
        });

        //me.expandPath(","+ecomParent,'id',',');
    }
});
