Ext.syncRequire([]);
Ext.define("CGP.mmaterialprocess.mbom.view.bomtree.controller.Controller", {
    /**
     * 新建bomItem时选择bomitem类型
     * @param {Ext.data.Store} store bomItem的Store
     * @param {Ext.data.Model} record 编辑的bomItem
     * @param {Boolean} editOrNew 当前操作bomItem的状态
     */
    selectBomItemType: function (store, record, editOrNew, treePanel, oringinRecord) {
        Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.SelectBomItemTypeWin', {
            store: store,
            record: record,
            editOrNew: editOrNew,
            treePanel: treePanel,
            oringinRecord: oringinRecord
        }).show();
    },
    /**
     * 获取bomtree节点的完整数据
     * @param data 需要提交的数据
     * @param nodePath 当前选中节点的路径
     * @param materialId 物料结构 顶层物料Id
     * @param bomTree 生产bom结构树
     * @param node 当前选中的节点
     * @param nodeType 当前选中的节点的类型
     */
    saveBomTreeNode: function (data, nodePath, materialId, bomTree, node, nodeType) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + materialId + '/competedTree?path=' + nodePath,
            method: 'PUT',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert('提示', '修改成功！', function () {
                        if (bomTree) {
                            var bomTreeStore = bomTree.store;
                            var currentNode = bomTree.getSelectionModel().getSelection()[0];
                            var parentNode = bomTreeStore.getNodeById(currentNode.data['parentId']);
                            bomTreeStore.load({
                                node: parentNode,
                                callback: function (records) {
                                    bomTree.getSelectionModel().select(currentNode);
                                }
                            });
                        }
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }

        });
    },
    /**
     * 获取bomtree节点的完整数据
     * @param nodePath 当前选中节点的路径
     * @param materialId 物料结构 顶层物料Id
     * @param centerPanel 展示详细数据的面板
     * @param node 当前选中的节点
     * @param nodeType 当前选中的节点的类型
     */
    refreshData: function (nodePath, materialId, centerPanel, node, nodeType) {
        //完整数的接口中取出来的数据不是DTO格式
        var url = mBomApiPath + 'api/eds/materials/' + materialId + '/competedTree?path=' + nodePath;

        if (nodeType == 'MaterialType' || nodeType == 'MaterialSpu') {
            url = mBomApiPath + 'api/eds/materialDTOs/' + nodePath.split('/').pop();
        }
        Ext.Ajax.request({
            method: 'GET',
            url: url,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                var data=responseMessage.data;
                if (responseMessage.success) {
                    if (nodeType == 'MaterialType' || nodeType == 'MaterialSpu') {
                        var newData = {};
                        newData = data.material;
                        newData.categories = data.categories;
                        data = newData;
                    }
                    if (nodeType == 'bomItem') {
                        var bomItemModel = Ext.create('CGP.mmaterialprocess.mbom.model.BomItem', data);
                        centerPanel.refreshData(data, bomItemModel, node);
                    } else {
                        centerPanel.refreshData(data, node, node);
                    }
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }

        });
    },
    /**
     * 修改和添加bomitem的窗口
     * @param {Ext.data.Store} store bomItem的Store
     * @param {Ext.data.Model} record 编辑的bomItem
     * @param {Boolean} editOrNew 当前操作bomItem的状态
     * @param {String} bomItemType bomItem的类型
     * @param {Ext.window.Window} selectTypeWin 新建BomItem 时选择的bomItem类型
     * @param {Ext.window.Window} materialScopeType 新建BomItem 时选择的materialScope类型
     */
    editBomItem: function (store, record, editOrNew, bomItemType, selectTypeWin, materialScopeType, treePanel, oringinRecord) {
        //var selectMaterialStore = Ext.create('CGP.mmaterialprocess.mbom.store.Material');
        if (editOrNew == 'modify') {

            Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.EditBomItemWin', {
                store: store,
                record: record,
                materialScopeType: materialScopeType,
                rootVisible: false,
                bomItemType: bomItemType,
                selectTypeWin: selectTypeWin,
                editOrNew: editOrNew,
                rootNode: {
                    _id: 'root',
                    name: 'root'
                }
            }).show();

        } else {//这边为新建
            Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.EditBomItemWin', {
                store: store,
                record: record,
                rootVisible: false,
                bomItemType: bomItemType,
                materialScopeType: materialScopeType,
                selectTypeWin: selectTypeWin,
                editOrNew: editOrNew,
                treePanel: treePanel,
                oringinRecord: oringinRecord,
                treeNode: oringinRecord,
                rootNode: {
                    _id: 'root',
                    name: 'root'
                }
            }).show();
        }
    },
    /**
     * 测试分支是否同行
     * @param {Ext.data.Store} store treeStore
     * @param {Node} selectNode 此时选中的节点
     */
    testDecision: function (store, selectNode) {
        var path = selectNode.getPath();
        var win = Ext.create('Ext.ux.window.ShowJsonDataWindowV2', {
            rawData: {},
            modal: true,
            isHiddenRawDateForm: true,
            isHiddenCurrentDataFrom: false,
            jsonTreePanelConfig: {
                showValue: true,//默认只显示key
                editable: true,//字段是否可以编辑,
                keyColumnConfig: {
                    editable: false,
                    text: 'key'
                }
            },
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: 'getValue',
                    handler: function (btn) {
                        var dataTree = btn.ownerCt.ownerCt.jsonTreePanel;
                        var data = dataTree.getValue();
                        var pathList = path.split('/');
                        var testResult = '';
                        Ext.Array.each(pathList, function (item, index) {
                            if (index > 1) {
                                var node = store.getNodeById(item);
                                var pass = true;
                                if (!Ext.isEmpty(node.get('condition').expression)) {
                                    eval(node.get('condition').expression.expression);
                                    pass = expression(data);
                                }
                                if (pass) {
                                    testResult += '<font color=green>' + item + '</font>';
                                } else {
                                    testResult += '<font color=red>' + item + '</font>';
                                    return false;
                                }
                                if (index != pathList.length - 1) {
                                    testResult += '&nbsp&nbsp&nbsp' + '➤' + '&nbsp&nbsp&nbsp'
                                }
                            }
                        });
                        //win.close();
                        Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.PreviewTestDecisionResult', {
                            testResult: testResult
                        });
                    }
                }
            ]

        });
        win.show();
    },
    /**
     * 在root添加，和不在root节点添加的过程不同
     * @param data
     * @param treePanel
     * @param win
     */
    addNewTreeNode: function (data, treePanel, win) {
        var record = null;
        var isRoot = false;

        if (!Ext.isEmpty(win.isRoot)) {
            isRoot = win.isRoot;
        }
        if (isRoot == false) {
            var nodeData = win.oringinRecord.getData();
            nodeData.decisions ? nodeData.decisions : nodeData.decisions = [];//有无该属性，没有就初始化一个
            nodeData.scopes ? nodeData.scopes : nodeData.scopes = [];//有无该属性，没有就初始化一个
        } else {
            var nodeData = win.rootMaterialData;
            nodeData.bomItemDecisions = nodeData.bomItemDecisions || [];
        }
        var newItemData = {};
        var url = mBomApiPath + 'api/eds/mbiDecisions/' + win.treeNode.getId();
        if (data.clazz == 'com.qpp.qris.eds.domain.mbi.MBICondition' || data.clazz == 'com.qpp.qris.eds.domain.mbi.MBINode') {
            //有独立的记录
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/mbiDecisions',
                method: 'POST',
                async: false,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                jsonData: data,
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel(responseMessage.data);
                        record.set('scopes', []);
                        record.set('decisions', []);
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }

            });
            newItemData = record.getData();
            var resultData = {
                idReference: newItemData._id,
                clazz: newItemData.clazz
            };
            if (isRoot) {
                url = mBomApiPath + 'api/eds/materialDTOs/' + win.treeNodeId;
                nodeData.bomItemDecisions.push(resultData)
            } else {
                nodeData.decisions.push(resultData);
            }
        } else {
            //无独立记录，保存在scopes中
            newItemData = data;
            nodeData.scopes.push(data);
        }


        Ext.Ajax.request({
            url: url,
            method: 'PUT',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: nodeData,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    var record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel(responseMessage.data);
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('addsuccessful'), function () {
                        win.close();
                        treePanel.store.load({
                            node: win.treeNode,
                            callback: function (records) {
                                win.treeNode.set('isLeaf', false);
                                win.treeNode.set('leaf', false);
                                win.treeNode.expand();
                                var newNode = treePanel.store.getNodeById(newItemData._id);
                                treePanel.getSelectionModel().select(newNode);
                            }
                        });
                        treePanel.mask.hide();
                    });

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        })
    },
    deleteTreeNode: function (treePanel, currentNodeId, parentNodeId, treeParentNode, currentRecord) {
        //删除节点，是否可以删除非子叶节点,如果在根节点下删除，则必须再修改mbom中对应的关联
        var record = null;
        if (treeParentNode.isRoot()) {
            var materialData = null;
            var deleteNode = null;
            //获取到数据
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/materialDTOs/' + treeParentNode.getId(),
                method: 'GET',
                async: false,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    var data = responseMessage.data;
                    var newData = {};
                    newData = data.material;
                    newData.categories = data.categories;
                    data = newData;
                    if (responseMessage.success) {
                        materialData = data;
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            });
            //删除节点
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/mbiDecisions/' + currentNodeId,
                method: 'DELETE',
                async: false,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        if (responseMessage.success) {
                            deleteNode = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel(responseMessage.data);
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            });
            //修改material中的关联,去除引用
            for (var i = 0; i < materialData.bomItemDecisions.length; i++) {
                var item = materialData.bomItemDecisions[i];
                if (item.idReference == deleteNode.getId()) {
                    materialData.bomItemDecisions.splice(i, 1);
                }
            }
            var newData = {};
            newData.categories = materialData.categories;
            delete materialData.categories;
            newData.material = materialData;
            materialData = newData;
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/materialDTOs/' + treeParentNode.getId(),
                method: 'PUT',
                async: false,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                jsonData: materialData,
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        if (responseMessage.success) {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('deleteSuccess'), function () {
                                treePanel.store.load({
                                    node: treeParentNode,
                                    callback: function (records) {
                                        treeParentNode.expand();
                                    }
                                });
                                treePanel.mask.hide();
                            })
                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            })

        } else {
            CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel.load(parentNodeId, {
                scope: this,
                failure: function (record, operation) {
                },
                success: function (parentNode, operation) {
                    var nodeData = parentNode.getData();
                    nodeData.decisions ? nodeData.decisions : nodeData.decisions = [];//有无该属性，没有就初始化一个
                    nodeData.scopes ? nodeData.scopes : nodeData.scopes = [];//有无该属性，没有就初始化一个
                    var newItemData = currentRecord.getData();
                    if (newItemData.clazz == 'com.qpp.qris.eds.domain.mbi.MBICondition' || newItemData.clazz == 'com.qpp.qris.eds.domain.mbi.MBINode') {
                        //有独立的记录
                        Ext.Ajax.request({
                            url: mBomApiPath + 'api/eds/mbiDecisions/' + currentNodeId,
                            method: 'DELETE',
                            async: false,
                            headers: {
                                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                            },
                            success: function (response) {
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                if (responseMessage.success) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    if (responseMessage.success) {
                                        record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel(responseMessage.data);
                                    } else {
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                    }
                                } else {
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            },
                            failure: function (response) {
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                            }
                        })
                        for (var i = 0; i < nodeData.decisions.length; i++) {
                            var item = nodeData.decisions[i];
                            if (item.idReference == newItemData._id) {
                                nodeData.decisions.splice(i, 1);
                            }
                        }
                    } else {
                        //无独立记录，保存在scopes中
                        for (var i = 0; i < nodeData.scopes.length; i++) {
                            var item = nodeData.scopes[i];
                            if (item._id == currentNodeId) {
                                nodeData.scopes.splice(i, 1);
                            }
                        }
                    }
                    Ext.Ajax.request({
                        url: mBomApiPath + 'api/eds/mbiDecisions/' + parentNodeId,
                        method: 'PUT',
                        async: false,
                        headers: {
                            Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                        },
                        jsonData: nodeData,
                        success: function (response) {
                            var responseMessage = Ext.JSON.decode(response.responseText);
                            if (responseMessage.success) {
                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                                    treePanel.store.load({
                                        node: treeParentNode,
                                        callback: function (records) {
                                            treeParentNode.set('isLeaf', false);
                                            treeParentNode.set('leaf', false);
                                            treeParentNode.expand();
                                            var newNode = treePanel.store.getNodeById(treeParentNode.getId());
                                            treePanel.getSelectionModel().select(newNode);
                                        }
                                    });
                                    treePanel.mask.hide();
                                });

                            } else {
                                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                            }
                        },
                        failure: function (response) {
                            var responseMessage = Ext.JSON.decode(response.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    })
                },
                callback: function (record, operation) {
                }
            })
        }


    },
    /**
     * 保存数据,MBICondition，和MBINode这两种类型先创建对应的节点记录，再修改其父节点
     * @param centerPanel
     * @param treePanel
     */
    saveCenterPanel: function (data, centerPanel, treePanel) {
        data = Ext.Object.merge(centerPanel.record.getData(), data);
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/mbiDecisions/' + centerPanel.record.getId(),
            method: 'PUT',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    var record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel(responseMessage.data);
                    centerPanel.record = record;
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                        treePanel.store.load({
                            node: centerPanel.treeNode.parentNode,
                            callback: function (records) {
                                centerPanel.treeNode.expand();
                                var newNode = treePanel.store.getNodeById(centerPanel.record.getId());
                                treePanel.getSelectionModel().select(newNode);
                            }
                        });
                        treePanel.mask.hide();
                    });

                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
    },
    saveBomItem: function (data, centerPanel, treePanel, record) {
        var parentNode = record.parentNode;
        CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel.load(parentNode.getId(), {
            scope: this,
            failure: function (record, operation) {
                Ext.Msg.alert('提示', '加载父节点数据失败！');
            },
            success: function (record, operation) {
                var parentData = record.getData();
                Ext.Array.each(parentData.scopes, function (item, index) {
                    if (item._id == data._id) {
                        parentData.scopes[index] = data;
                    }
                });
                Ext.Ajax.request({
                    url: mBomApiPath + 'api/eds/mbiDecisions/' + parentNode.getId(),
                    method: 'PUT',
                    async: false,
                    headers: {
                        Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                    },
                    jsonData: parentData,
                    success: function (response) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        if (responseMessage.success) {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                                treePanel.store.load({
                                    node: parentNode,
                                    callback: function (records) {
                                        parentNode.set('isLeaf', false);
                                        parentNode.set('leaf', false);
                                        parentNode.expand();
                                        var newNode = treePanel.store.getNodeById(data._id);
                                        treePanel.getSelectionModel().select(newNode);
                                    }
                                });
                                treePanel.mask.hide();
                            });

                        } else {
                            Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                        }
                    },
                    failure: function (response) {
                        var responseMessage = Ext.JSON.decode(response.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                })
            },
            callback: function (record, operation) {
            }
        })
    },
    addMMDecision: function (data, treePanel, win) {
        var record = null;
        var nodeData = win.oringinRecord.getData();
        nodeData.decisions ? nodeData.decisions : nodeData.decisions = [];//有无该属性，没有就初始化一个
        nodeData.scopes ? nodeData.scopes : nodeData.scopes = [];//有无该属性，没有就初始化一个
        var newItemData = {};
        if (data.clazz == 'com.qpp.qris.eds.domain.mbi.MBICondition' || data.clazz == 'com.qpp.qris.eds.domain.mbi.MBINode') {
            //有独立的记录
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/mbiDecisions',
                method: 'POST',
                async: false,
                headers: {
                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                },
                jsonData: data,
                success: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    if (responseMessage.success) {
                        record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel(responseMessage.data);
                        record.set('scopes', []);
                        record.set('decisions', []);
                    } else {
                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                    }
                },
                failure: function (response) {
                    var responseMessage = Ext.JSON.decode(response.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            });
            newItemData = record.getData();
            newItemData.idReference = newItemData._id;
            nodeData.decisions.push(newItemData);

        } else {
            //无独立记录，保存在scopes中
            newItemData = data;
            nodeData.scopes.push(data);
        }
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/mbiDecisions/' + win.treeNode.getId(),
            method: 'PUT',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: nodeData,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    var record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypModel(responseMessage.data);
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                        win.close();
                        treePanel.store.load({
                            node: win.treeNode,
                            callback: function (records) {
                                win.treeNode.set('isLeaf', false);
                                win.treeNode.set('leaf', false);
                                win.treeNode.expand();
                                var newNode = treePanel.store.getNodeById(newItemData._id);
                                treePanel.getSelectionModel().select(newNode);
                            }
                        });
                        treePanel.mask.hide();
                    });
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        })
    }

});
