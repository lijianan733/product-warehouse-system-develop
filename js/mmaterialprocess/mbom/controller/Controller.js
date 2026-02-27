//test publish
Ext.syncRequire([
    'CGP.mmaterialprocess.mbom.view.information.views.UxFieldContainer',
    'CGP.mmaterialprocess.mbom.model.MaterialDetail',
    'CGP.mmaterialprocess.mbom.model.Material', 'CGP.common.model.MaterialModel',
    'Ext.ux.tree.UxTreeComboHasPagingV2',
    'CGP.mmaterialprocess.mbom.model.MaterialCategory']);
Ext.define("CGP.mmaterialprocess.mbom.controller.Controller", {
    statics: {
        rtAttributeArray: []
    },
    /**
     * 查看物料详情
     * @param {Ext.tab.Panel} infoTab 物料详情TabPanel
     * @param {String} materialId 物料ID
     * @param {Boolean} isLeaf 是否为子节点
     * @param {String} parentId 父物料ID
     */
    showMaterialInfo: function (infoTab, materialId, isLeaf, parentId) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materialDTOs/' + materialId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                var newData = {};
                newData = data.material;
                newData.categories = data.categories;
                if (responseMessage.success) {
                    infoTab.refreshData(newData, isLeaf, parentId);
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    /**
     * 类目下的所有物料，并赋值与展示页面，进行数据展示
     * @param {Node} record 物料Id
     * @param {Ext.tab.Panel} infoTab 展示页面的容器组件
     * @param {Boolean} isLeaf 是否叶子节点
     * @param {Node} parentId 父节点ID
     */
    refreshMaterialGrid: function (record, infoTab, isLeaf, parentId, searchMaterialId) {
        infoTab.refreshData(record, isLeaf, parentId, searchMaterialId);
    },
    /**
     * 取得物料详细信息，并赋值与展示页面，进行数据展示
     * @param {Node} record 物料Id
     * @param {Ext.tab.Panel} infoTab 展示页面的容器组件
     * @param {Boolean} isLeaf 是否叶子节点
     * @param {Node} parentId 父节点ID
     */
    refreshData: function (record, infoTab, isLeaf, parentId) {
        if (infoTab) {
            var myMask = new Ext.LoadMask(infoTab, {msg: "正在加载..."});
            myMask.show();
        }
        var materialId = record.getId();
        var arr = materialId.split('-');
        var recordId = arr[arr.length - 1];
        console.log('asdfasdfasf')
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materialDTOs/' + recordId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                var newData = {};
                newData = data.material;
                newData.categories = data.categories;
                data = newData;
                if (responseMessage.success) {
                    if (myMask != undefined) {
                        myMask.hide();
                    }
                    var isLeaf = data.leaf;
                    infoTab.refreshData(data, isLeaf, parentId);
                } else {
                    if (myMask != undefined) {
                        myMask.hide();
                    }
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                if (myMask != undefined) {
                    myMask.hide();
                }
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    /**
     * 右键点击节点时显示菜单操作
     * @param {Ext.tree.Panel} view 树结构
     * @param {Node} record 选中的节点
     * @param {Event} e 事件对象
     * @param {String} parentId 父节点ID
     * @param {Boolean} isLeaf 是否叶子节点
     */
    itemEventMenu: function (view, record, e, parentId, isLeaf) {
        var me = this;
        var infoTab = view.ownerCt.ownerCt.getComponent('infoTab');
        var tree = view.ownerCt;
        var materialId = record.get('_id');
        var isSpu = record.get('type') === 'MaterialSpu';
        me.refreshData(record, infoTab, isLeaf, parentId);
        e.stopEvent();
        var menu = Ext.create('Ext.menu.Menu', {
            items: [
                {
                    text: i18n.getKey('add'),
                    itemId: 'add',
                    hidden: isSpu,
                    handler: function () {
                        me.selectMaterialType(tree, record);
                    }
                },
                {
                    text: i18n.getKey('delete'),
                    itemId: 'delete',
                    hidden: !record.get('isLeaf') || !(record.get('state') == 'Ineffective'),//已用的不能删除
                    handler: function () {
                        var treeStore = tree.getStore();
                        var parentNode = record.parentNode;
                        me.deleteMaterial(materialId, parentNode, treeStore, record, infoTab, null);

                    }
                },
                {
                    text: i18n.getKey('check') + i18n.getKey('bomStructure'),
                    itemId: 'checkBomtree',
                    hidden: record.get('type') == 'category',
                    handler: function () {
                        var id = record.get('id');
                        var name = record.get('name');
                        var type = record.get('type');
                        var state = record.get('state');
                        JSOpen({
                            id: 'mbom_bomtree',
                            url: path + "partials/mmaterialprocess/mbom/bomtree.html?materialId=" + id + '&materialName=' + name + '&type=' + type + '&state=' + state,
                            title: i18n.getKey('produce') + i18n.getKey('bomTree'),
                            refresh: true
                        });
                        //me.checkBomTree(record);
                    }
                },
                {
                    text: i18n.getKey('modify') + i18n.getKey('catalog'),
                    itemId: 'modifyCategory',
                    hidden: !(record.get('state') == 'Ineffective'),//已用的不能删除,
                    handler: function () {
                        var id = record.get('id');
                        var name = record.get('name');
                        var type = record.get('type');
                        me.modifyCategory(id, null);
                        //me.checkBomTree(record);
                    }
                }
            ]
        });
        menu.showAt(e.getXY());
    },
    /**
     * 在非根节点上添加物料时进行物料类型选择
     * @param {Ext.tree.Panel} tree
     * @param {Node} record添加该物料的树的节点
     */
    selectMaterialType: function (tree, record) {
        var me = this;
        Ext.create('Ext.window.Window', {
            width: 400,
            height: 200,
            title: i18n.getKey('selectMaterialType'),
            modal: true,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    padding: '20 20 0 20',
                    items: [
                        {
                            xtype: 'combo',
                            fieldLabel: i18n.getKey('materialType'),
                            name: 'materialType',
                            width: 300,
                            editable: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: ['name', 'value'],
                                data: [
                                    {name: 'MMU', value: 'MaterialSpu'}
                                    ,
                                    {name: 'MMT', value: 'MaterialType'}
                                ]
                            }),
                            queryMode: 'local',
                            displayField: 'name',
                            valueField: 'value',
                            allowBlank: false,
                            itemId: 'materialType'
                        }
                    ]
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('nextStep'),
                iconCls: 'icon_next_step',
                handler: function (comp) {
                    console.log('aaa');
                    var selectTypeWin = this.ownerCt.ownerCt;
                    var partnerMaterialId = record.getId();
                    var partnerNode = record;
                    if (partnerMaterialId == 'root') {
                        partnerMaterialId = null;
                        partnerNode = null;
                    }
                    var form = selectTypeWin.down('form');
                    if (form.isValid()) {
                        var materialType = form.getComponent('materialType').getValue();
                        me.categoryNewMaterial(materialType, partnerMaterialId, tree, selectTypeWin, partnerNode);
                    }
                }
            }, {
                xtype: 'button',
                iconCls: 'icon_cancel',
                text: i18n.getKey('cancel'),
                handler: function (comp) {
                    comp.ownerCt.ownerCt.close();
                }
            }]
        }).show();
    },
    /**
     * 添加一个新的物料
     * @param {Object} materialData 父节点数据
     * @param {Ext.window.Window} win 添加物料的窗口
     * @param {Node} parentNode 父节点
     * @param {Ext.window.Window} selectTypeWin 添加物料时选择物料类型的窗口
     */
    addMaterial: function (materialData, win, parentNode, selectTypeWin) {
        var controller = this;
        var deal = function () {
            var newData = {};
            newData.categories = materialData.categories;
            delete materialData.categories;
            newData.material = materialData;
            materialData = newData;
            var request = {
                url: mBomApiPath + 'api/eds/materialDTOs',
                method: 'POST',
                timeout: 180000,
                jsonData: materialData,
                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                success: function (res) {
                    var responseMessage = Ext.JSON.decode(res.responseText);
                    var data = responseMessage.data;
                    var newData = {};
                    newData = data.material;
                    newData.categories = data.categories;
                    data = newData;
                    if (responseMessage.success) {
                        Ext.Msg.alert('提示', '添加成功！', function () {
                            var treeStore = win.treeView.getStore();
                            if (parentNode) {//有
                                treeStore.load({
                                    node: parentNode,
                                    callback: function (records) {
                                        parentNode.set('isLeaf', false);
                                        parentNode.set('leaf', false);
                                        parentNode.expand();
                                        var newNode = treeStore.getNodeById(data._id);
                                        win.treeView.getSelectionModel().select(newNode);
                                    }
                                })
                            } else {
                                treeStore.reload({
                                    callback: function () {
                                        var newNode = treeStore.getNodeById(data._id);
                                        win.treeView.getSelectionModel().select(newNode);
                                    }
                                });
                            }
                            win.close();
                            if (selectTypeWin) {
                                selectTypeWin.close();
                            }
                        });
                    } else {
                        Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                    }
                },
                failure: function (resp) {
                    var response = Ext.JSON.decode(resp.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            };
            if (materialData.childItems) {
                var itemLength = materialData.childItems.length;
                if (itemLength > 0) {
                    for (var i = 0; i < itemLength; i++) {
                        (function (j) {
                            var callback = function (key) {
                                var bomItemId = key;
                                var bomItemIdStr = bomItemId.toString();
                                materialData.childItems[j]._id = bomItemIdStr;
                                if (j == itemLength - 1) {
                                    Ext.Ajax.request(request);
                                }
                            };
                            JSGetCommonKey(true, callback)
                        })(i);
                    }
                } else {
                    Ext.Ajax.request(request);
                }
            } else {
                Ext.Ajax.request(request);
            }
        };
        controller.checkMMIsExtra(materialData).then(function (checkResult) {
            console.log(checkResult)
            //todo 现在不会发现相似物料的情形
            if (checkResult.length > 0) {
                var win = Ext.create('Ext.window.Window', {
                    modal: true,
                    title: '有相似物料如下,是否继续新建？',
                    constrain: true,
                    items: [
                        {
                            xtype: 'grid',
                            width: 500,
                            height: 350,
                            store: {
                                xtype: 'store',
                                fields: [
                                    '_id', 'name', 'state'
                                ],
                                data: checkResult
                            },
                            columns: [
                                {
                                    dataIndex: '_id',
                                    text: i18n.getKey('id')
                                },
                                {
                                    dataIndex: 'name',
                                    text: i18n.getKey('name')
                                }, {
                                    dataIndex: 'state',
                                    text: i18n.getKey('state')
                                },
                            ]
                        }
                    ],
                    bbar: {
                        xtype: 'bottomtoolbar',
                        saveBtnCfg: {
                            handler: function (btn) {
                                deal();
                            }
                        }
                    }
                });
                win.show();
            } else {
                deal();
            }
        });
    },


    /**
     * 检查物料是否已经存在,
     * 如果有相似的物料，将会是一个物料详细信息的数组
     */
    checkMMIsExtra: function (MMData) {
        async function fun() {
            var url = mBomApiPath + 'api/eds/materials/material/md5';
            var result = await new Promise(function (resolve, reject) {
                JSAjaxRequest(url, 'POST', true, MMData, false, function (require, success, response) {
                    if (success) {
                        var responseText = Ext.JSON.decode(response.responseText);
                        if (responseText.success) {
                            var materialInfo = responseText.data;
                            resolve(materialInfo);
                        } else {
                            reject(arguments);
                        }
                    } else {
                        reject(arguments);
                    }
                })
            });
            console.log(result);
            return result;
        };
        return fun();
    },

    /**
     * 删除物料
     * @param {string} materialId 物料ID
     * @param {Object} parentNode 删除物料的父节点
     * @param {Ext.data.TreeStore}treeStore
     * @param {Object} record 是否叶子节点
     * @param {component} infoTab 是否叶子节点
     * @param {Store} gridStore 分页物料store
     */
    deleteMaterial: function (materialId, parentNode, treeStore, record, infoTab, gridStore) {
        if (record.get('isLeaf')) {
            Ext.Msg.confirm('提示', '是否删除该物料？', callback);

            function callback(id) {
                if (id === 'yes') {
                    Ext.Ajax.request({
                        url: mBomApiPath + 'api/eds/materialDTOs/' + materialId,
                        method: 'DELETE',
                        headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                        success: function (res) {
                            var responseMessage = Ext.JSON.decode(res.responseText);
                            if (responseMessage.success) {
                                Ext.Msg.alert('提示', "删除成功！");
                                treeStore.load({
                                    node: parentNode,
                                    callback: function (records) {
                                        Ext.Array.each(records, function (item) {
                                            if (item.get('type') == 'MaterialSpu') {
                                                item.set('icon', '../mbom/S.png');
                                            } else {
                                                item.set('icon', '../mbom/T.png');
                                            }
                                        });
                                    }
                                });
                                if (gridStore) {
                                    gridStore.loadPage(1);
                                }
                            } else {
                                Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                            }
                        },
                        failure: function (resp) {
                            var response = Ext.JSON.decode(resp.responseText);
                            Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                        }
                    })
                }
            }
        } else {
            Ext.Msg.alert('警告', '该物料下存在子物料，不允许删除！');
        }
    },
    /**
     * 新建bomItem时选择bomitem类型
     * @param {Ext.data.Store} store bomItem的Store
     * @param {Ext.data.Model} record 编辑的bomItem
     * @param {Boolean} editOrNew 当前操作bomItem的状态
     * @param {Object} materialData 物料的数据
     */
    selectBomItemType: function (store, record, editOrNew, materialData) {
        Ext.create('CGP.mmaterialprocess.mbom.view.information.views.SelectBomItemType', {
            store: store,
            record: record,
            editOrNew: editOrNew,
            materialData: materialData
        }).show();
    },
    /**
     * 修改和添加bomitem的窗口
     * @param {Ext.data.Store} store bomItem的Store
     * @param {Ext.data.Model} record 编辑的bomItem
     * @param {Boolean} editOrNew 当前操作bomItem的状态
     * @param {Object} materialData 物料的数据
     * @param {String} bomItemType bomItem的类型
     * @param {Ext.window.Window} selectTypeWin 新建BomItem 时选择的bomItem类型
     */
    editBomItem: function (store, record, editOrNew, materialData, bomItemType, selectTypeWin, materialScopeType) {
        if (editOrNew == 'modify') {
            if (materialData.parentId == 'root' || Ext.isEmpty(materialData.parentId)) {//无父物料
                Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditBomItemWin', {
                    store: store,
                    record: record,
                    materialScopeType: materialScopeType,
                    rootVisible: false,
                    bomItemType: bomItemType,
                    selectTypeWin: selectTypeWin,
                    editOrNew: editOrNew,
                    materialData: materialData,
                    rootNode: {
                        _id: 'root',
                        name: 'root'
                    }
                }).show();
            } else {
                //有父物料，同名bomItem中的
                Ext.Ajax.request({
                    url: mBomApiPath + 'api/eds/materialDTOs/' + materialData.parentId,
                    method: 'GET',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (res) {
                        var responseMessage = Ext.JSON.decode(res.responseText);
                        var data = responseMessage.data;
                        var newData = {};
                        newData = data.material;
                        newData.categories = data.categories;
                        data = newData;
                        if (responseMessage.success) {
                            //遍历父物料的BomItem,查找相同name名字的记录，该BomItem的可以选择物料仅可以是父物料选择的子集
                            var rootNode = {
                                _id: 'root',
                                name: 'root'
                            };
                            for (var i = 0; i < data.childItems.length; i++) {
                                var item = data.childItems[i];
                                if (item.name == record.get('name')) {
                                    if (item.material) {//如果有该属性
                                        rootNode = {
                                            _id: item.material._id,
                                            name: item.material.name,
                                            clazz: item.material.clazz
                                        }
                                    } else if (item.materialScope && item.materialScope.clazz == 'com.qpp.qris.eds.domain.materialScope.SingleMaterialScope') {
                                        //获取到物料的数据
                                        Ext.Ajax.request({
                                            url: mBomApiPath + 'api/eds/materialDTOs/' + item.materialScope.mm.idReference,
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
                                                    rootNode = {
                                                        _id: data._id,
                                                        name: data.name,
                                                        clazz: data.clazz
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
                                    }
                                    break;
                                }
                            }
                            Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditBomItemWin', {
                                store: store,
                                record: record,
                                bomItemType: bomItemType,
                                selectTypeWin: selectTypeWin,
                                materialScopeType: materialScopeType,
                                rootVisible: materialData.type == 'MaterialType',
                                editOrNew: editOrNew,
                                materialData: materialData,
                                rootNode: rootNode
                            }).show();
                        } else {
                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                });
            }
        } else {//这边为新建
            Ext.create('CGP.mmaterialprocess.mbom.view.information.views.editbomitem.EditBomItemWin', {
                store: store,
                record: record,
                rootVisible: false,
                bomItemType: bomItemType,
                materialScopeType: materialScopeType,
                selectTypeWin: selectTypeWin,
                editOrNew: editOrNew,
                materialData: materialData,
                rootNode: {
                    _id: 'root',
                    name: 'root'
                }
            }).show();
        }
    },
    /**
     *操作单条constraints
     * @param {Ext.grid.Panel} grid 约束界面表格
     * @param {Ext.data.Model} record 单条constraint
     * @param {String} createOrEdit 对单条约束的操作状态
     */
    openConstraints: function (grid, record, createOrEdit) {
        var record = record;
        if (createOrEdit == 'create') {
            record = Ext.create("CGP.mmaterialprocess.mbom.model.Constraint", {
                quantity: null,
                clazz: ''
            })
            Ext.create('Ext.window.Window', {
                title: i18n.getKey('selectType'),
                layout: 'fit',
                modal: true,
                items: [
                    {
                        xtype: 'form',
                        border: false,
                        padding: 10,
                        width: 450,
                        height: 80,
                        items: [
                            {
                                xtype: 'combo',
                                width: 350,
                                fieldLabel: i18n.getKey('type'),
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'name', 'value'
                                    ],
                                    data: [
                                        {
                                            name: i18n.getKey('FixedQuantityConstraint'),
                                            value: domainObj['FixedQuantityConstraint']
                                        },
                                        {
                                            name: i18n.getKey('InsertRatioConstraint'),
                                            value: domainObj['InsertRatioConstraint']
                                        },
                                        {
                                            name: i18n.getKey('RangeQuantityConstraint'),
                                            value: domainObj['RangeQuantityConstraint']
                                        },
                                        {
                                            name: i18n.getKey('CalculatedQuantityConstraint'),
                                            value: domainObj['CalculatedQuantityConstraint']
                                        },
                                        {
                                            name: i18n.getKey('FillQuantityConstraint'),
                                            value: domainObj['FillQuantityConstraint']
                                        }
                                    ]
                                }),
                                itemId: 'constraint',
                                editable: false,
                                queryMode: 'local',
                                name: 'constraint',
                                displayField: 'name',
                                valueField: 'value'
                            }
                        ]
                    }
                ],
                bbar: ['->', {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    handler: function () {
                        var win = this.ownerCt.ownerCt;
                        var clazz = this.ownerCt.ownerCt.down('form').getComponent('constraint').getValue();
                        Ext.create("CGP.mmaterialprocess.mbom.view.information.views.AddConstraint", {
                            grid: grid,
                            clazz: clazz,
                            win: win,
                            record: record,
                            createOrEdit: createOrEdit
                        }).show();
                    }
                }]
            }).show();
        } else {
            Ext.create("CGP.mmaterialprocess.mbom.view.information.views.AddConstraint", {
                grid: grid,
                record: record,
                clazz: record.get('clazz'),
                createOrEdit: createOrEdit
            }).show();
        }
    },
    /**
     *添加materialViewType的窗口
     * @param {Ext.data.Store} store 物料已拥有的materialView
     * @param {Array} filterData 需要过滤的materialView的ID集合
     */
    addMtViews: function (store, filterData) {
        Ext.create('CGP.mmaterialprocess.mbom.view.information.views.AddMtViews', {
            existStore: store,
            filterData: filterData
        }).show();
    },
    /**
     * 修改物料信息
     * @param {Object} data 最新的物料数据
     * @param {Ext.tree.Panel} treePanel 物料树结构视图
     */
    updateMaterial: function (data, treePanel, BomTree) {
        var me = this;
        var newData = {};
        newData.categories = data.categories;
        delete data.categories;
        newData.material = data;
        data = newData;
        var materialId = data.material._id;
        var request = {
            url: mBomApiPath + 'api/eds/materialDTOs/' + data.material._id,
            method: 'PUT',
            jsonData: data,
            timeout: 180000,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert('提示', '修改成功！', function () {
                        if (BomTree) {
                            var bomTreeStore = BomTree.store;
                            var currentNode = BomTree.getSelectionModel().getSelection()[0];
                            var parentNode = bomTreeStore.getNodeById(currentNode.data['parentId']);
                            if (currentNode.isRoot()) {
                                BomTree.getSelectionModel().clearSelections();
                                currentNode.set('name', responseMessage.data.material.name);
                                currentNode.set('state', responseMessage.data.material.state);
                                BomTree.getSelectionModel().select(currentNode);
                                bomTreeStore.load({
                                    node: currentNode,
                                    callback: function (records) {
                                        //
                                    }
                                })
                            } else {
                                parentNode = bomTreeStore.getNodeById(currentNode.data['parentId']);
                                bomTreeStore.load({
                                    node: parentNode,
                                    callback: function (records) {
                                        records.forEach(function (item) {
                                            if (item.get('id') == responseMessage.data.material._id) {
                                                BomTree.getSelectionModel().select(item);
                                                return false;
                                            }
                                        })
                                    }
                                })
                            }
                            ;
                        } else if (treePanel) {
                            var bomTreeStore = treePanel.store;
                            var currentNode = treePanel.getSelectionModel().getSelection()[0];
                            var parentNode = null;
                            if (currentNode.isRoot()) {
                                treePanel.getSelectionModel().clearSelections();
                                currentNode.set('name', responseMessage.data.material.name);
                                currentNode.set('state', responseMessage.data.material.state);
                                treePanel.getSelectionModel().select(currentNode);
                            } else {
                                parentNode = bomTreeStore.getNodeById(currentNode.data['parentId']);
                                bomTreeStore.load({
                                    node: parentNode,
                                    callback: function (records) {
                                        records.forEach(function (item) {
                                            if (item.getId() == responseMessage.data.material._id) {
                                                treePanel.getSelectionModel().select(item);
                                                return false;
                                            }
                                        });
                                    }
                                });
                            }
                        } else {
                            if (responseMessage.data.material.state == 'Effective') {
                                var id = responseMessage.data.material._id;
                                var isLeaf = responseMessage.data.material.isLeaf;
                                var parentId = responseMessage.data.material.parentId;
                                //正在使用，
                                JSOpen({
                                    id: 'mbom_material' + '_edit',
                                    url: path + "partials/mmaterialprocess/mbom/editreadonly.html?materialId=" + id + '&isLeaf=' + isLeaf + '&parentId=' + parentId + '&isOnly=true',
                                    title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
                                    refresh: true
                                });
                            }
                        }
                    });
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        };
        if (data.childItems) {
            var itemLength = data.childItems.length;
            if (itemLength > 0) {
                for (var i = 0; i < itemLength; i++) {

                    (function (j) {
                        if (Ext.isEmpty(data.childItems[j]._id)) {
                            var callback = function (key) {
                                var bomItemId = bomItemId;
                                var bomItemIdStr = bomItemId.toString();
                                data.childItems[j]._id = bomItemIdStr;
                                if (j == itemLength - 1) {
                                    Ext.Ajax.request(request);
                                }
                            };
                            JSGetCommonKey(true, callback);
                        } else {
                            if (j == itemLength - 1) {
                                Ext.Ajax.request(request);
                            }
                        }

                    })(i);
                }
            } else {
                Ext.Ajax.request(request);
            }
        } else {
            Ext.Ajax.request(request);
        }
    },
    /**
     * 可选件配置成完备件
     * @param {Ext.data.Store} store bomitem的store
     * @param {Ext.data.Model} record 当前操作的bomItem
     * @param {Number} rowIndex 当前操作的record的位置
     * @param {String} materialType bomitem所属物料类型
     */
    deployFixed: function (store, record, rowIndex, materialType) {
        Ext.create('CGP.mmaterialprocess.mbom.view.information.views.DeployFixedWin', {
            store: store,
            record: record,
            rowIndex: rowIndex,
            materialType: materialType
        }).show();
    },
    /**
     * 待定件生成完备件
     * @param {Ext.data.Store} store bomitem的store
     * @param {Ext.data.Model} record 当前操作的bomItem
     * @param {Number} rowIndex 当前操作的record的位置
     * @param {String} materialType bomitem所属物料类型
     */
    createFixed: function (store, record, rowIndex, materialType) {
        var min = record.get('range').min;
        var max = record.get('range').max;
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('confirmNewNum'),
            modal: true,
            width: 350,
            height: 150,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    padding: '10 10 0 10',
                    items: [
                        {
                            name: 'fixedCount',
                            xtype: 'numberfield',
                            itemId: 'fixedCount',
                            id: 'fixedCount',
                            minValue: min,
                            maxValue: max,
                            fieldLabel: i18n.getKey('quantity') + '(' + min + '~' + max + ')',
                            allowBlank: false
                        }
                    ]
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                handler: function (comp) {
                    var form = comp.ownerCt.ownerCt.down('form');
                    var fixedCount = form.getComponent('fixedCount').getValue();
                    if (form.isValid()) {
                        Ext.create('CGP.mmaterialprocess.mbom.view.information.views.CreateFixedWin', {
                            fixedCount: fixedCount,
                            numberWin: comp.ownerCt.ownerCt,
                            store: store,
                            record: record,
                            rowIndex: rowIndex,
                            materialType: materialType
                        }).show();
                    }
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                handler: function (comp) {
                    comp.ownerCt.ownerCt.close();
                }
            }]
        }).show();
    },
    /**
     *完备件重新关联物料
     * @param {Ext.data.Store} store bomitem的store
     * @param {Ext.data.Model} record 当前操作的bomItem
     * @param {Number} rowIndex 当前操作的record的位置
     * @param {String} materialType bomitem所属物料类型
     */
    anewRelatedMaterial: function (store, record, rowIndex, parentData) {
        Ext.create('CGP.mmaterialprocess.mbom.view.information.views.anewRelatedMaterial', {
            store: store,
            record: record,
            rowIndex: rowIndex,
            parentData: parentData
        }).show();
    },
    /**
     * 右键点击节点时显示菜单操作
     * @param {Ext.tree.Panel} view 树结构
     * @param {Node} record 选中的节点
     * @param {Event} e 事件对象
     * @param {String} parentId 父节点ID
     * @param {Boolean} isLeaf 是否叶子节点
     * @param {String} treeType 物料视图类型
     */
    categoryEventMenu: function (view, record, e, parentId, isLeaf, treeType) {
        var me = this;
        var centerPanel = view.ownerCt.ownerCt.getComponent('centerPanel');
        var grid = null;
        if (centerPanel.getComponent('materialGrid')) {
            grid = centerPanel.getComponent('materialGrid').down('grid');
        }
        var tree = view.ownerCt;
        var categoryId = record.get('_id');
        var type = record.get('type');
        e.stopEvent();

        var menu = Ext.create('Ext.menu.Menu', {
            items: [
                {
                    text: i18n.getKey('add') + i18n.getKey('catalog'),
                    itemId: 'add',
                    handler: function () {
                        me.addCategory(tree, record);
                    }
                },
                {
                    text: i18n.getKey('move') + i18n.getKey('catalog'),
                    disabledCls: 'menu-item-display-none',
                    handler: function () {
                        me.moveCategoryWin(tree)
                    }
                }
                ,
                {
                    text: i18n.getKey('delete'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !record.get('isLeaf'),
                    itemId: 'delete',
                    handler: function () {
                        me.deleteCategory(tree, record)
                    }
                },
                {
                    text: i18n.getKey('modify') + i18n.getKey('name'),
                    disabledCls: 'menu-item-display-none',
                    itemId: 'modifyName',
                    handler: function () {
                        me.modifyCatagoryName(tree, record)
                    }
                }
            ]
        });

        menu.showAt(e.getXY());
    },
    /**
     * 查看BOM树结构视图
     * @param {Ext.data.Model} record 操作的当前物料
     */
    checkBomTree: function (record) {
        var bomTree = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.BomTree', {
            record: record
        });
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('bomStructure'),
            modal: true,
            layout: 'fit',
            width: 600,
            height: 500,
            items: [bomTree]
        }).show();
    },
    /**
     * 修改物料的类目
     * @param {String} materialId 物料ID
     * @param {Ext.grid.Panel} grid 物料表格视图
     * @param {Ext.tree.Panel} treePanel categoryTree
     * *@param {String} categoryId 类目ID
     */
    modifyCategory: function (materialId, grid, treePanel, categoryId) {
        var categoryStore = Ext.create('CGP.mmaterialprocess.mbom.store.MaterialCategory', {
            params: {
                filter: Ext.JSON.encode([
                    {
                        name: 'clazz',
                        type: 'string',
                        value: 'com.qpp.qris.eds.domain.category.MaterialCategory'
                    }
                ])
            }
        });
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('modify') + i18n.getKey('catalog'),
            modal: true,
            layout: 'fit',
            autoShow: true,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    width: 350,
                    padding: 10,
                    height: 70,
                    items: [
                        {
                            value: categoryId,
                            allowBlank: false,
                            itemId: 'category',
                            fieldLabel: i18n.getKey('catalog'),
                            name: 'category',
                            xtype: 'uxtreecombohaspaging',
                            haveReset: true,
                            ishiddenCheckSelected: true,
                            infoUrl: mBomApiPath + 'api/eds/categories/{recordId}',
                            pathUrl: mBomApiPath + 'api/eds/categories/{recordId}/hierarchyPath',
                            store: categoryStore,
                            displayField: 'name',
                            valueField: '_id',
                            width: 300,
                            treeWidth: 450,
                            multiselect: false,
                            useRawValue: true,
                            selType: 'rowmodel',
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
                            editable: false
                        }/*,
                         {
                         value: categoryId,
                         width: 350,
                         allowBlank: false,
                         itemId: 'category',
                         fieldLabel: i18n.getKey('category'),
                         name: 'category',
                         xtype: 'materialtreecombo',
                         store: Ext.create('CGP.mmaterialprocess.mbom.store.MaterialCategory'),
                         displayField: 'name',
                         valueField: '_id',
                         haveReset: true,
                         treeWidth: 450,
                         editable: false,
                         selType: 'rowmodel',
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
                         }

                         function addRecRecord(record) {
                         for (var i = 0, j = recursiveRecords.length; i < j; i++) {
                         var item = recursiveRecords[i];
                         if (item) {
                         if (item.getId() == record.getId()) return;
                         }
                         }
                         if (record.getId() <= 0) return;
                         recursiveRecords.push(record);
                         }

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
                         comp.tree.expandAll();
                         }
                         }

                         }*/
                    ]
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (comp) {
                    var form = comp.ownerCt.ownerCt.down('form');
                    var category = form.getComponent('category').getValue();
                    if (form.isValid()) {
                        //修改物料类目
                        Ext.Ajax.request({
                            url: mBomApiPath + 'api/eds/materials/' + materialId + '/category?materialCategoryId=' + category['_id'],
                            method: 'PUT',
                            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                            success: function (res) {
                                var responseMessage = Ext.JSON.decode(res.responseText);
                                if (responseMessage.success) {
                                    Ext.Msg.alert('提示', '修改成功！');
                                    var categoryTree = Ext.getCmp('categoryMaterialTree');
                                    var treeStore = categoryTree.getStore();
                                    treeStore.load({
                                        callback: function (records) {
                                            categoryTree.expandAll();
                                        }
                                    });
                                    treeStore.on('load', function (store, node, records) {
                                        var moveNode = treeStore.getNodeById(category['_id']);
                                        categoryTree.getSelectionModel().select(moveNode);
                                    });
                                    if (!Ext.isEmpty(grid)) {
                                        var gridStore = grid.getStore();
                                        gridStore.load();
                                    }
                                    comp.ownerCt.ownerCt.close();
                                } else {
                                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                                }
                            },
                            failure: function (resp) {
                                var response = Ext.JSON.decode(resp.responseText);
                                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                            }
                        })
                    }
                }
            }]
        });
    },
    deleteCategory: function (tree, record) {
        var categoryId = record.get('_id');
        var parentNode = record.parentNode;
        var request = {
            url: mBomApiPath + 'api/eds/categories/' + categoryId,
            method: 'DELETE',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    Ext.Msg.alert('提示', "删除成功！");
                    //var rootNode = treeStore.getRootNode();
                    var refreshNode = parentNode.parentNode;
                    if (Ext.isEmpty(refreshNode)) {
                        refreshNode = parentNode;
                    }
                    var treeStore = tree.getStore();
                    treeStore.load({
                        node: parentNode,
                        callback: function (records) {
                            Ext.Array.each(records, function (item) {
                                item.set('icon', '../mbom/category.png');
                            });
                        }
                    });
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        };
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/categories/' + categoryId + '/materials?page=1&limit=20',
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                if (responseMessage.success) {
                    var content = responseMessage.data.content;
                    if (!Ext.isEmpty(content)) {
                        Ext.Msg.alert('提示', '此类目下存在物料，不允许删除！')
                    } else {
                        Ext.Msg.confirm('提示', '是否删除该类目？', callback);

                        function callback(id) {
                            if (id === 'yes') {
                                Ext.Ajax.request(request)
                            }
                        }
                    }
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });

    },
    addCategory: function (tree, record) {
        var categoryId;
        if (Ext.isEmpty(record)) {
            categoryId = 'root'
        } else {
            categoryId = record.get('_id');
        }
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('add') + i18n.getKey('catalog'),
            layout: 'fit',
            modal: true,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    width: 450,
                    height: 80,
                    padding: 10,
                    header: false,
                    items: [
                        {
                            xtype: 'textfield',
                            itemId: 'name',
                            fieldLabel: i18n.getKey('name'),
                            width: 350,
                            allowBlank: false,
                            name: 'name'
                        }
                    ]
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    handler: function () {
                        var win = this.ownerCt.ownerCt;
                        var name = win.down('form').getComponent('name');
                        if (name.isValid()) {
                            var categoryName = win.down('form').getComponent('name').getValue();
                            var parentId = categoryId == 'root' ? null : record.get('_id');
                            var jsonData = {
                                name: categoryName,
                                parent: {
                                    idReference: parentId,
                                    clazz: 'com.qpp.qris.eds.domain.category.MaterialCategory'
                                }
                            };
                            if (parentId == null) {
                                delete jsonData.parent;
                            }
                            jsonData.clazz = "com.qpp.qris.eds.domain.category.MaterialCategory";
                            var url = mBomApiPath + 'api/eds/categories/';
                            JSAjaxRequest(url, "POST", true, jsonData, null, function (require, success, response) {
                                if (success) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    var data = responseMessage.data;
                                    var parentNode = record;
                                    if (Ext.isEmpty(record)) {
                                        parentNode = tree.getRootNode()
                                    }
                                    if (responseMessage.success) {
                                        Ext.Msg.alert('提示', '添加成功！');
                                        var treeStore = tree.getStore();

                                        var refreshNode = parentNode.parentNode;
                                        if (Ext.isEmpty(refreshNode)) {
                                            refreshNode = parentNode;
                                        }
                                        treeStore.load({
                                            node: parentNode,
                                            callback: function (records) {
                                                parentNode.set('isLeaf', false);
                                                parentNode.set('leaf', false);
                                                parentNode.expand();

                                                var newNode = treeStore.getNodeById(data['_id']);
                                                Ext.Array.each(records, function (item) {
                                                    item.set('icon', '../mbom/category.png');
                                                });
                                                tree.getSelectionModel().select(newNode);
                                            }
                                        });
                                        win.close();
                                    }
                                }
                            });
                        }
                    }
                }
            }


        }).show();

    },
    modifyBelongCategory: function () {
        var me = this;
        var request = {
            url: mBomApiPath + 'api/eds/categories/{categoryId}',
            method: 'PUT',
            jsonData: data,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert('提示', '修改成功！');
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        };
        Ext.Ajax.request(request);
    },
    /**
     * 当在物料类目视图添加物料
     * @param {Node} category 在该类目下添加物料
     * @param {Ext.data.Store} gridStore 类目下的materialgrid store
     * @param {Ext.tree.Panel} treePanel 类目下的materialgrid store
     *
     */
    categoryAddMaterial: function (category, gridStore, treePanel) {
        var me = this;
        me.categorySelectWin(category, gridStore, treePanel);


    },
    /**
     * 当在物料类目视图添加物料时，选择父物料和物料类型的窗口
     * @param {Node} category 在该类目下添加物料
     * @param {Ext.data.Store} gridStore 类目下的materialgrid store
     * @param {Ext.tree.Panel} treePanel categoryTree
     */
    categorySelectWin: function (category, gridStore, treePanel) {
        var me = this;
        var material;
        Ext.create('Ext.window.Window', {
            width: 400,
            height: 200,
            title: i18n.getKey('selectMaterialType') + '·' + i18n.getKey('parentMaterial'),
            modal: true,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    padding: '20 20 0 20',
                    items: [
                        {
                            xtype: 'combo',
                            fieldLabel: i18n.getKey('materialType'),
                            name: 'materialType',
                            width: 300,
                            editable: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: ['name', 'value'],
                                data: [
                                    {name: 'MMU', value: 'MaterialSpu'}
                                    ,
                                    {name: 'MMT', value: 'MaterialType'}
                                ]
                            }),
                            queryMode: 'local',
                            displayField: 'name',
                            valueField: 'value',
                            allowBlank: false,
                            itemId: 'materialType'
                        },
                        {
                            name: 'material',
                            xtype: 'uxtreecombohaspaging',
                            fieldLabel: i18n.getKey('parentMaterial'),
                            itemId: 'displayMaterial',
                            store: Ext.create('CGP.mmaterialprocess.mbom.store.MaterialOnlyType'),
                            displayField: 'name',
                            width: 300,
                            haveReset: true,
                            valueField: '_id',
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
                                load: function () {
                                    arguments[0].ownerTree.expandAll();
                                }
                            },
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
                            }
                        }
                    ]
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('nextStep'),
                iconCls: 'icon_next_step',
                handler: function (comp) {
                    var selectTypeWin = this.ownerCt.ownerCt;
                    var form = selectTypeWin.down('form');
                    if (form.isValid()) {
                        var materialType = form.getComponent('materialType').getValue();
                        var materialId = form.getComponent('displayMaterial').getValue();
                        me.categoryNewMaterial(materialType, materialId, gridStore, selectTypeWin);
                    }
                }
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (comp) {
                    comp.ownerCt.ownerCt.close();
                }
            }]
        }).show();
    },
    /**
     *
     * @param materialType
     * @param materialId
     * @param treePanel
     * @param selectTypeWin
     * @param treePanelRecord 在某节点下添加物料才有该属性
     */
    categoryNewMaterial: function (materialType, partnerMaterialId, treePanel, selectTypeWin, treePanelRecord) {
        if (!Ext.isEmpty(partnerMaterialId)) {
            Ext.Ajax.request({
                url: mBomApiPath + 'api/eds/materialDTOs/' + partnerMaterialId,
                method: 'GET',
                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                success: function (res) {
                    var responseMessage = Ext.JSON.decode(res.responseText);
                    var data = responseMessage.data;
                    var newData = {};
                    newData = data.material;
                    newData.categories = data.categories;
                    data = newData;
                    if (responseMessage.success) {
                        /*if (Ext.isEmpty(data.spuRtType) && materialType == 'MaterialSpu') {
                         Ext.Msg.alert('提示', "已选的父物料中没有定义spuRtType,不能新建MMU。请重选父物料或为该物料添加SpuRtType");
                         return;
                         }*/
                        //根据父物料的RtType,决定子物料可选RtType的继承结构
                        var winConfig = {
                            materialType: materialType,
                            treeView: treePanel,
                            parentData: data,
                            selectTypeWin: selectTypeWin,
                            parentNode: treePanelRecord
                        };
                        var rtTypeNode;
                        if (data.rtType) {
                            Ext.Ajax.request({
                                url: mBomApiPath + 'api/rtTypes/' + data.rtType['idReference'],
                                method: 'GET',
                                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                success: function (res) {
                                    var responseMessage = Ext.JSON.decode(res.responseText);
                                    var rtTypeData = responseMessage.data;
                                    if (responseMessage.success) {
                                        rtTypeNode = {
                                            _id: data.rtType['idReference'],
                                            name: rtTypeData.name
                                        };
                                        winConfig.rtTypeNode = rtTypeNode;
                                        Ext.create('CGP.mmaterialprocess.mbom.view.AddMaterialWin', winConfig).show();
                                    } else {
                                        Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                                    }
                                },
                                failure: function (resp) {
                                    var response = Ext.JSON.decode(resp.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                }
                            });
                        } else {
                            rtTypeNode = null;
                            winConfig.rtTypeNode = rtTypeNode;
                            Ext.create('CGP.mmaterialprocess.mbom.view.AddMaterialWin', winConfig).show();
                        }

                    } else {
                        Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                    }
                },
                failure: function (resp) {
                    var response = Ext.JSON.decode(resp.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            });
        } else {
            Ext.create('CGP.mmaterialprocess.mbom.view.AddMaterialWin', {
                materialType: materialType,
                parentData: null,
                treeView: treePanel,
                selectTypeWin: selectTypeWin
                /*      treeView: treePanel,

                     category: category,
                      parentNode: category,
                      gridStore: gridStore*/
            }).show();
        }
    },
    /**
     * 移动的
     * @param tree
     */
    moveCategoryWin: function (tree) {
        Ext.create('CGP.mmaterialprocess.mbom.view.information.views.MoveCategoryWin', {
            tree: tree
        }).show();
    },
    /**
     * 移动category
     * @param {String} targetNodeId 将移动至的目标节点ID
     * @param {Ext.tree.Panel} tree categoryTree
     * @param {Node} moveNode 移动的category
     * @param {Ext.window.Window} win 选择移动目标节点的窗口
     */
    moveCategory: function (targetNodeId, tree, moveNode, win) {
        var moveNodeId = moveNode.getId();
        var jsonData = {
            name: moveNode.get('name'),
            parentId: targetNodeId,
            parent: {
                "idReference": targetNodeId,
                "clazz": "com.qpp.qris.eds.domain.category.MaterialCategory"
            },
            code: moveNode.get('code'),
            clazz: moveNode.get('clazz')
        };
        var request = {
            url: mBomApiPath + 'api/eds/categories/' + moveNode.getId(),
            method: 'PUT',
            jsonData: jsonData,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    var treeStore = tree.getStore();
                    treeStore.load({
                        /*callback: function () {
                            tree.expandAll();
                        }*/
                    });
                    win.close();
                    treeStore.on('load', function (store, node, records) {
                        var moveNodeYet = store.getNodeById(moveNodeId);
                        tree.getSelectionModel().select(moveNodeYet);
                    });
                } else {
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        };
        Ext.Ajax.request(request);
    },
    /**
     * 修改category名称
     * @param {Ext.tree.Panel} tree categoryTree
     * @param {Node} record 要修改的category
     */
    modifyCatagoryName: function (tree, record) {
        var me = this;
        Ext.create('Ext.window.Window', {
            width: 400,
            height: 150,
            title: i18n.getKey('modify') + i18n.getKey('name'),
            modal: true,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    padding: '20 20 0 20',
                    items: [
                        {
                            xtype: 'textfield',
                            fieldLabel: i18n.getKey('name'),
                            name: 'name',
                            itemId: 'categoryName',
                            allowBlank: false,
                            width: 300
                        }
                    ]
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                lastStepBtnCfg: {
                    xtype: 'multilanguage_button',
                    btnAlwaysShow: true,
                    iconCls: 'icon_multilangual',
                    text: i18n.getKey('multilanguage'),
                    hidden: false,
                    webType: 'QRIS',
                    objectClazz: 'com.qpp.qris.eds.domain.category.MaterialCategory',
                    objectId: record.get('_id'),
                    handler: function (btn) {
                        var clazz = btn.objectClazz.split('.').pop();
                        JSOpen({
                            id: 'edit' + '_multiLanguage',
                            url: path + 'partials/multilanguage/main.html' +
                                '?objectClazz=' + btn.objectClazz +
                                '&objectId=' + btn.objectId +
                                '&webType=' + btn.webType,
                            title: i18n.getKey('multilanguage') + '(' + clazz + ')',
                            refresh: true
                        })
                    },
                },
                saveBtnCfg: {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    handler: function (comp) {
                        var win = this.ownerCt.ownerCt;
                        var form = win.down('form');
                        if (form.isValid()) {
                            var categoryName = form.getComponent('categoryName').getValue();
                            modify(tree, record, categoryName, win);
                        }
                    }
                }
            },
        }).show();

        function modify(tree, node, categoryName, win) {
            var jsonData = {
                _id: node.getId(),
                name: categoryName,
                parent: {idReference: node.get('parentId'), clazz: node.get('clazz')},
                clazz: node.get('clazz')
            };
            if (Ext.isEmpty(node.get('parentId')) || node.get('parentId') == 'root') {
                delete jsonData.parent;
            }
            var request = {
                url: mBomApiPath + 'api/eds/categories/' + node.getId(),
                method: 'PUT',
                jsonData: jsonData,
                headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                success: function (res) {
                    var responseMessage = Ext.JSON.decode(res.responseText);
                    var data = responseMessage.data;
                    if (responseMessage.success) {
                        var treeStore = tree.getStore();
                        treeStore.load({
                            node: node.parentNode,
                            callback: function (records) {
                                var refreshNode = treeStore.getNodeById(node.getId());
                                tree.getSelectionModel().select(refreshNode);
                            }
                        });
                        win.close();
                    } else {
                        Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                    }
                },
                failure: function (resp) {
                    var response = Ext.JSON.decode(resp.responseText);
                    Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                }
            };
            Ext.Ajax.request(request);
        }

    },
    /**
     * 批量修改物料的类目
     * @param {Array} materialIdArr 需要修改类目的物料Id数组
     * @param {Ext.grid.Panel} grid 物料表格视图
     * @param {Ext.tree.Panel} treePanel categoryTree
     * @param {String} categoryId 物料原类目Id
     */
    batchModifyCategory: function (materialIdArr, grid, treePanel, categoryId) {
        var length = materialIdArr.length;
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('modify') + i18n.getKey('catalog'),
            modal: true,
            layout: 'fit',
            id: 'batchModifyCategory',
            autoShow: true,
            items: [
                {
                    xtype: 'form',
                    border: false,
                    width: 500,
                    padding: 10,
                    height: 70,
                    items: [
                        {
                            value: categoryId,
                            width: 450,
                            allowBlank: false,
                            itemId: 'category',
                            fieldLabel: i18n.getKey('catalog'),
                            name: 'category',
                            xtype: 'uxtreecombohaspaging',
                            store: Ext.create('CGP.mmaterialprocess.mbom.store.MaterialCategory', {
                                params: {
                                    filter: Ext.JSON.encode([
                                        {
                                            name: 'clazz',
                                            type: 'string',
                                            value: 'com.qpp.qris.eds.domain.category.MaterialCategory'
                                        }
                                    ])
                                }
                            }),
                            displayField: 'name',
                            valueField: '_id',
                            haveReset: true,
                            treeWidth: 450,
                            editable: false,
                            selType: 'rowmodel',
                            rootVisible: false,
                            selectChildren: false,
                            canSelectFolders: true,
                            multiselect: false,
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
                            defaultColumnConfig: {
                                renderer: function (value, metadata, record) {
                                    return record.get("name") + '<font color="green"><' + record.get('_id') + '></font>';
                                }
                            }
                            /*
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
                             comp.tree.expandAll();
                             }
                             }
                             */

                        }
                    ]
                }
            ],
            bbar: ['->', {
                xtype: 'button',
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function (comp) {
                    var form = comp.ownerCt.ownerCt.down('form');
                    if (form.isValid()) {
                        var mask = comp.ownerCt.ownerCt.setLoading();
                        var category = form.getComponent('category').getValue();
                        for (var h = 0; h < length; h++) {
                            (function (g) {
                                Ext.Ajax.request({
                                    url: mBomApiPath + 'api/eds/materials/' + materialIdArr[g] + '/category?materialCategoryId=' + category,
                                    method: 'PUT',
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    success: function (res) {
                                        var responseMessage = Ext.JSON.decode(res.responseText);
                                        if (responseMessage.success) {
                                            if (g == length - 1) {
                                                mask.hide();
                                                Ext.Msg.alert('提示', '修改成功！');
                                                var categoryTree = Ext.getCmp('categoryMaterialTree');
                                                var treeStore = categoryTree.getStore();
                                                treeStore.load({
                                                    callback: function (records) {
                                                        categoryTree.expandAll();
                                                    }
                                                });
                                                treeStore.on('load', function (store, node, records) {
                                                    var moveNode = treeStore.getNodeById(category);
                                                    categoryTree.getSelectionModel().select(moveNode);
                                                });
                                                /*if(!Ext.isEmpty(grid)){
                                                 var gridStore = grid.getStore();
                                                 gridStore.load();
                                                 }*/
                                                Ext.getCmp('batchModifyCategory').close();
                                            }
                                        } else {
                                            mask.hide();
                                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message);
                                            return;
                                        }
                                    },
                                    failure: function (resp) {
                                        mask.hide();
                                        var response = Ext.JSON.decode(resp.responseText);
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                                        return;
                                    }
                                })
                            })(h)
                        }
                    }
                }
            }]
        });
    },
    /**
     * 查看物料详情
     * @param id
     * @param isLeaf
     * @param parentId
     */
    checkMaterial: function (id, isLeaf, parentId) {
        JSOpen({
            id: 'mbom_material' + '_edit' + '1',
            url: path + "partials/mmaterialprocess/mbom/edit.html?materialId=" + id + '&isLeaf=' + isLeaf + '&parentId=' + parentId + '&isOnly=true',
            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
            refresh: true
        })
    },
    editQuantityDsc: function (data) {

    },
    /**
     * 选择可配置产品
     */
    selectConfigurableProduct: function (recordId) {
        var productStore = Ext.create('CGP.common.productsearch.store.ProductStore', {
            params: {
                filter: Ext.JSON.encode([{
                    name: 'type',
                    type: 'string',
                    value: '%Configurable%'
                }])
            }
        });
        var win = Ext.create('Ext.window.Window', {
            modal: true,
            constrain: true,
            width: 350,
            height: 150,
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            title: i18n.getKey('select') + i18n.getKey('configurableProduct'),
            items: [
                {
                    name: 'configurabelProduct',
                    xtype: 'gridcombo',
                    itemId: 'configurabelProduct',
                    fieldLabel: i18n.getKey('configurableProduct'),
                    multiSelect: false,
                    displayField: 'name',
                    valueField: 'id',
                    labelAlign: 'right',
                    store: productStore,
                    queryMode: 'remote',
                    editable: false,
                    allowBlank: false,
                    matchFieldWidth: false,
                    pickerAlign: 'bl',
                    defaultListConfig: {
                        emptyText: '',
                        loadingText: 'Loading...',
                        loadingHeight: 70,
                        minWidth: 70,
                        maxHeight: 350,
                        shadow: 'sides'
                    },
                    gridCfg: {
                        store: productStore,
                        height: 300,
                        width: 550,
                        viewConfig: {
                            enableTextSelection: true
                        },
                        columns: [
                            {
                                text: i18n.getKey('id'),
                                width: 80,
                                dataIndex: 'id',
                                sortable: false
                            },
                            {
                                text: i18n.getKey('name'),
                                width: 200,
                                dataIndex: 'name',
                                sortable: false
                            },
                            {
                                text: i18n.getKey('sku'),
                                width: 200,
                                dataIndex: 'sku',
                                sortable: false
                            }
                        ],
                        tbar: {
                            layout: {
                                type: 'column'
                            },
                            defaults: {
                                width: 170,
                                isLike: false,
                                padding: 2
                            },
                            items: [
                                {
                                    xtype: 'numberfield',
                                    fieldLabel: i18n.getKey('id'),
                                    name: 'id',
                                    hideTrigger: true,
                                    isLike: false,
                                    labelWidth: 40
                                },
                                {
                                    xtype: 'textfield',
                                    fieldLabel: i18n.getKey('name'),
                                    name: 'name',
                                    labelWidth: 40
                                },
                                '->',
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('search'),
                                    width: 80,
                                    handler: function (btn) {
                                        var queries = [];
                                        var items = this.ownerCt.items.items;
                                        var store = this.ownerCt.ownerCt.getStore();
                                        var params = {};
                                        store.proxy.oldExtraParams = {
                                            filter: Ext.JSON.encode([{
                                                name: 'type',
                                                type: 'string',
                                                value: '%Configurable%'
                                            }])
                                        };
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
                                            queries.push({
                                                name: 'type',
                                                type: 'string',
                                                value: '%Configurable%'
                                            });
                                            store.proxy.extraParams = {
                                                filter: Ext.JSON.encode(queries)
                                            };
                                        } else {
                                        }
                                        store.loadPage(1);
                                    }
                                },
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('clear'),
                                    width: 80,
                                    handler: function (btn) {
                                        var items = this.ownerCt.items.items;
                                        var store = this.ownerCt.ownerCt.getStore();
                                        store.proxy.oldExtraParams = {
                                            filter: Ext.JSON.encode([{
                                                name: 'type',
                                                type: 'string',
                                                value: '%Configurable%'
                                            }])
                                        };
                                        for (var i = 0; i < items.length; i++) {
                                            if (items[i].xtype == 'button')
                                                continue;
                                            if (Ext.isEmpty(items[i].value))
                                                continue;
                                            items[i].setValue('');
                                        }
                                        store.proxy.extraParams = store.proxy.oldExtraParams;
                                    }
                                }
                            ]
                        },
                        bbar: Ext.create('Ext.PagingToolbar', {
                            store: productStore,
                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                            emptyMsg: i18n.getKey('noData')
                        })
                    }
                }
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('nextStep'),
                    iconCls: 'icon_next_step',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var configurabelProduct = win.getComponent('configurabelProduct');
                        if (configurabelProduct.isValid()) {
                            JSOpen({
                                id: 'generateMMUAndProcesss',
                                url: path + "partials/mmaterialprocess/mbom/view/generatemmuandprocess/main.html?mmtId=" + recordId + '&configurableProductId=' + configurabelProduct.getSubmitValue().pop(),
                                title: i18n.getKey('generate') + i18n.getKey('MMUAndProcess'),
                                refresh: true
                            });
                            win.close();
                        }
                    }
                }
            ]
        });
        win.show();
    },
    copyMMT: function (mmtId, mmtName, materialGrid) {
        var win = Ext.create('CGP.mmaterialprocess.mbom.view.information.views.copymmt.CopyMMTWindow', {
            mmtId: mmtId,
            mmtName: mmtName,
            materialGrid: materialGrid
        });
        win.show();
    },
    /**
     * 复制MMT包括配置
     */
    copyMMTWithConfig: function (MMTId) {
        var allowSMTId = [];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/productMaterialsRelationship/' + MMTId + '/smts',
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    allowSMTId = responseMessage.data;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        var onlyMMTStore = Ext.create('CGP.mmaterialprocess.mbom.store.SMaterial', {
            autoLoad: true,
            params: {
                filter: Ext.JSON.encode([{
                    name: 'includeIds',
                    type: 'string',
                    value: '[' + allowSMTId.toString() + ']'
                }])
            }
        });
        var win = Ext.create('Ext.window.Window', {
            container: false,
            modal: true,
            height: 150,
            width: 500,
            title: i18n.getKey('复制物料' + MMTId + '(包含配置)'),
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            items: [
                {
                    name: 'SMT',
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('关联的SMT'),
                    itemId: 'SMT',
                    store: onlyMMTStore,
                    displayField: 'name',
                    allowBlank: false,
                    width: 450,
                    listConfig: {
                        emptyText: '无关联的SMT'
                    },
                    valueField: '_id',
                    editable: false,

                }
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var smt = win.getComponent('SMT');
                        if (smt.isValid()) {
                            win.el.mask('创建中...');
                            Ext.Ajax.request({
                                url: mBomApiPath + 'api/eds/materials/' + MMTId + '/smt/' + smt.getValue() + '/tree/copy',
                                method: 'POST',
                                headers: {
                                    Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
                                },
                                success: function (response) {
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    var newMMT = responseMessage.data._id;
                                    if (responseMessage.success) {
                                        win.el.unmask();
                                        win.close();
                                        Ext.Msg.confirm(
                                            i18n.getKey('prompt'),
                                            i18n.getKey('copy') + i18n.getKey('success') + '<br>' + i18n.getKey('新物料ID:') + newMMT + '<br>' + '是否查看新物料?',
                                            function (selecter) {
                                                if (selecter == 'yes') {
                                                    if (responseMessage.data.state == 'Effective') {//生效在用的物料
                                                        JSOpen({
                                                            id: 'mbom_material' + '_edit',
                                                            url: path + 'partials/mmaterialprocess/mbom/editreadonly.html?materialId=' + newMMT + '&isOnly=true',
                                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + newMMT + ')',
                                                            refresh: true
                                                        })
                                                    } else {
                                                        JSOpen({
                                                            id: 'mbom_material' + '_edit',
                                                            url: path + 'partials/mmaterialprocess/mbom/edit.html?materialId=' + newMMT + '&isOnly=true',
                                                            title: i18n.getKey('produce') + i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + newMMT + ')',
                                                            refresh: true
                                                        })
                                                    }

                                                }
                                            });
                                    } else {
                                        win.el.unmask();
                                        win.close();
                                        Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                    }
                                },
                                failure: function (response) {
                                    win.el.unmask();
                                    var responseMessage = Ext.JSON.decode(response.responseText);
                                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                                }
                            });

                        }

                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }
            ]

        });
        win.show();
    },
    /**
     * 编辑Mrp参数
     */
    editMrpParamConfig: function (MMId) {
        var me = this;
        var mrpParamConfigs = [];
        var filterData = Ext.JSON.encode([{
            "name": "mmId",
            "type": "string",
            "value": MMId
        }]);
        Ext.Ajax.request({
            url: encodeURI(mBomApiPath + 'api/eds/mmAndExtAttributeRelationships?page=1&start=0&limit=25&filter=' + filterData),
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    mrpParamConfigs = responseMessage.data.content;
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });
        var currentMrpParamConfig = mrpParamConfigs[0];
        var mrpParamStore = Ext.create('Ext.data.Store', {
            autoLoad: true,
            fields: ['name', {'name': 'value', type: 'object'}],
            data: Ext.Object.isEmpty(currentMrpParamConfig) ? [] : currentMrpParamConfig.values
        });
        var win = Ext.create('Ext.window.Window', {
            container: false,
            modal: true,
            title: i18n.getKey('Mrp') + i18n.getKey('param') + i18n.getKey('config'),
            layout: {
                type: 'fit'
            },
            items: [
                {
                    xtype: 'gridfieldwithcrudv2',
                    hideLabel: true,
                    itemId: 'values',
                    name: 'values',
                    height: 300,
                    width: 500,
                    winConfig: {
                        formConfig: {
                            width: 500,
                            defaults: {
                                width: 450
                            },
                            items: [
                                {
                                    xtype: 'textfield',
                                    name: 'name',
                                    allowBlank: false,
                                    itemId: 'name',
                                    fieldLabel: i18n.getKey('name')
                                }, {
                                    name: 'value',
                                    xtype: 'valueexfield',
                                    allowBlank: false,
                                    commonPartFieldConfig: {
                                        uxTextareaContextData: true,
                                        defaultValueConfig: {
                                            type: 'String'
                                        }
                                    },
                                    fieldLabel: 'value',
                                    itemId: 'value'
                                }
                            ]
                        },
                    },
                    //hidden: true,
                    //disabled: true,
                    gridConfig: {
                        store: mrpParamStore,
                        columns: [
                            {
                                text: i18n.getKey('name'),
                                dataIndex: 'name',
                                tdCls: 'vertical-middle'
                            },
                            {
                                text: i18n.getKey('value'),
                                dataIndex: 'value',
                                xtype: 'valueexcomponentcolumn',
                                readOnly: true,
                                canChangeValue: false,//是否可以通过编辑改变record的
                                flex: 1
                            }
                        ]
                    },

                }
            ],
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.currentMrpParamConfig = currentMrpParamConfig;
                        me.saveMrpParamConfig(win.currentMrpParamConfig, win, MMId);
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        btn.ownerCt.ownerCt.close();
                    }
                }
            ]

        });
        win.show();
    },


    /**
     * 编辑物料生产信息
     */
    editMrpMaterialRelationship: function (materialId, materialClazz) {
        var win = Ext.create('CGP.mmaterialprocess.mbom.view.mrpmaterialrelation.view.ManageMrpMaterialRelationWin', {
            materialId: materialId,
            materialClazz: materialClazz
        });
        win.show();
    },
    saveMrpParamConfig: function (data, win, MMId) {
        var valuesComp = win.getComponent('values');
        var values = valuesComp.getSubmitValue();
        var method = 'POST';
        var url = 'api/eds/mmAndExtAttributeRelationships'
        var jsonData = {
            "mmId": MMId,
            "clazz": "com.qpp.qris.eds.domain.material.external.MMAndExtAttributeRelationship",
            "values": values
        }
        if (!Ext.Object.isEmpty(data)) {
            jsonData._id = data._id;
            method = 'PUT';
            url = url + '/' + data._id;
        }

        win.el.mask('保存中...');
        Ext.Ajax.request({
            url: mBomApiPath + url,
            method: method,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            jsonData: jsonData,
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                //win.data = responseMessage.data;
                if (responseMessage.success) {
                    win.el.unmask();
                    win.close();
                } else {
                    win.el.unmask();
                    win.close();
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            },
            failure: function (response) {
                win.el.unmask();
                var responseMessage = Ext.JSON.decode(response.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
            }
        });


    },
    /**
     * 查看复制历史
     */
    checkCopyMMTWithConfigHistory: function (mmtId) {
        var win = Ext.create('CGP.mmaterialprocess.mbom.view.checkcopymmthistory.CheckCopyMMTHistoryWindow', {
            mmtId: mmtId
        });
        win.show();
    },
    monitorPointConfig: function (mmId) {
        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materialDTOs/' + mmId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                var success = response.success;
                if (success) {
                    JSOpen({
                        id: 'monitorpointconfig',
                        url: path + 'partials/mmaterialprocess/mbom/view/monitorpointconfig/main.html?id=' + mmId + '&rootName=' + response.data.material.name,
                        title: i18n.getKey('monitor') + i18n.getKey('point') + i18n.getKey('config'),
                        refresh: true
                    });
                }
            }
        });

    },
    deleteMaterialFormMaterialCategoly: function (materialIds, categolyId, gridStore, treePanel) {
        Ext.Msg.confirm('提示', '是否从当前类目下移除该物料？', callback);

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: mBomApiPath + 'api/eds/categories/' + categolyId + '/materials',
                    method: 'DELETE',
                    jsonData: materialIds,
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (res) {
                        var responseMessage = Ext.JSON.decode(res.responseText);
                        var data = responseMessage.data;
                        if (responseMessage.success) {
                            Ext.Msg.alert('提示', "移除该物料成功！", function () {
                                gridStore.load();
                                var materialSearch = treePanel.getDockedItems('toolbar[dock="top"]')[0].getComponent('materialSearch');
                                materialSearch.onTrigger2Click();
                            });
                        } else {
                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                        }
                    },
                    failure: function (resp) {
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                })
            }
        }
    },
    /**
     * 切换smt的只读状态
     */
    switchReadOnlyState: function (smtId, state) {
        var result = false;

        Ext.Ajax.request({
            url: mBomApiPath + 'api/eds/materials/' + smtId + '/tree/isReadOnly?isReadOnly=' + state,
            method: 'PUT',
            async: false,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (resp) {
                var response = Ext.JSON.decode(resp.responseText);
                var success = response.success;
                if (success) {
                    result = true;
                }
            }
        });
        return result;
    }
});
