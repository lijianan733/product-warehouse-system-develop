Ext.syncRequire([]);
Ext.define("CGP.mmaterialprocess.mbom.view.mbidecision.controller.Controller", {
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
            title: i18n.getKey('test') + i18n.getKey('decision') + i18n.getKey('tree'),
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
                                console.log('asdfa');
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
        var materialId = JSGetQueryString('materialId') || treePanel.materialId;
        /* if (!Ext.isEmpty(win.isRoot)) {
             isRoot = win.isRoot;
         }*/
        var path = win.treeNode.getPath().split('/' + materialId + '/')[1];
        var newItemData = {};
        /*
                if (data.clazz == 'com.qpp.qris.eds.domain.decisionNode.MBICondition' || data.clazz == 'com.qpp.qris.eds.domain.decisionNode.MBINode') {
        */
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + materialId + '/mbiDecision' + (path ? '?parentPath=' + path : ''),
            method: 'POST',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    var record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypeModel(responseMessage.data);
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
        var materialId = JSGetQueryString('materialId') || treePanel.materialId;
        var path = currentRecord.getPath().split('/' + materialId + '/')[1];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + materialId + '/mbiDecision?path=' + path,
            method: 'DELETE',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('deleteSuccess'), function () {
                        treePanel.store.load({
                            node: treeParentNode,
                            callback: function (records) {
                                if (treeParentNode.childNodes.length == 0) {
                                    treeParentNode.set('leaf', true);
                                }
                                treeParentNode.expand();
                            }
                        });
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
     * 保存数据,MBICondition，和MBINode这两种类型先创建对应的节点记录，再修改其父节点
     * @param centerPanel
     * @param treePanel
     */
    saveCenterPanel: function (data, centerPanel, treePanel) {
        var materialId = JSGetQueryString('materialId') || centerPanel.materialId;
        var recordId = centerPanel.treeNode.getId();
        data._id = recordId;
        var path = centerPanel.treeNode.getPath().split('/' + materialId + '/')[1];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + materialId + '/mbiDecision?path=' + path,
            method: 'PUT',
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    var record = new CGP.mmaterialprocess.mbom.view.mbidecision.model.MMTypeModel(responseMessage.data);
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

        var materialId = JSGetQueryString('materialId') || treePanel.materialId;
        var recordId = centerPanel.treeNode.getId();
        data._id = recordId;
        var path = centerPanel.treeNode.getPath().split('/' + materialId + '/')[1];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + materialId + '/mbiDecision?path=' + path,
            method: 'PUT',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: data,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('saveSuccess'), function () {
                        var newPath = centerPanel.treeNode.getPath();
                        treePanel.store.load({
                            node: centerPanel.treeNode.parentNode,
                            callback: function () {
                                treePanel.selectPath(newPath);
                                treePanel.mask.hide();
                            }
                        });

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

    },search: function (items,store) {
        var queries = [];
        var params = {};
        for (var i = 0; i < items.length; i++) {
            var query = {};
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            query.name = items[i].name;
            if (!Ext.isEmpty(items[i].isLike) && !items[i].isLike) {
                query.value = items[i].getValue();
            } else if (Ext.isEmpty(items[i].isLike) || items[i].isLike) {
                query.value = '%' + items[i].getValue() + '%'
            }
            if (Ext.isNumber(query.value)) {
                query.type = 'number';
            } else {
                query.type = 'string';
            }
            queries.push(query);
        }
        if (queries.length > 0) {
            store.proxy.extraParams = {
                filter: Ext.JSON.encode(queries)
            }
        } else {
            store.proxy.extraParams = null;
        }

        store.loadPage(1);
    },
    clearParams: function (items,store) {



        for (var i = 0; i < items.length; i++) {
            if (items[i].xtype == 'button')
                continue;
            if (Ext.isEmpty(items[i].value))
                continue;
            items[i].setValue('');
        }

        store.proxy.extraParams = null;
    }

});
