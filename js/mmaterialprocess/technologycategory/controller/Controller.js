Ext.syncRequire(['']);
Ext.define("CGP.mmaterialprocess.technologycategory.controller.Controller", {
    /**
     * 类目下的所有工艺，并赋值与展示页面，进行数据展示
     * @param {Node} record 工艺record
     * @param {Ext.tab.Panel} infoTab 展示页面的容器组件
     * @param {String} searchTechId 父节点ID
     */
    refreshTechGrid: function (record, infoTab, searchTechId) {
        infoTab.refreshData(record, searchTechId);
    },
    /**
     * 取得工艺详细信息，并赋值与展示页面，进行数据展示
     * @param {Node} record 工艺record
     * @param {Ext.tab.Panel} infoTab 展示页面的容器组件
     */
    refreshData: function (record, infoTab) {
        if (infoTab) {
            var myMask = new Ext.LoadMask(infoTab, {msg: "正在加载..."});
            myMask.show();
        }
        var materialId = record.getId();
        var arr = materialId.split('-');
        var recordId = arr[arr.length - 1];
        Ext.Ajax.request({
            url: mBomApiPath + 'api/technologies/' + recordId,
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    if (myMask != undefined) {
                        myMask.hide();
                    }
                    infoTab.refreshData(data);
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
     * 新建一个物料填写信息窗口
     * @param {Object} techlData 新tech的数据
     * @param {Ext.window.Window} selectTypeWin 选择工艺类型的窗口
     * @param {Node} categoryNode 类目节点
     * @param {Ext.window.Window} editWin 编辑窗口
     * @param {Ext.data.Store} gridStore 在工艺类目视图添加工艺时的工艺的store
     */
    newTech: function (techlData, selectTypeWin, categoryNode, editWin, gridStore) {
        /*techlData.category = {
            idReference: categoryNode.getId(),
            clazz: categoryNode.get('clazz')
        };*/

        var request = {
            url: mBomApiPath + 'api/eds/technologies',
            method: 'POST',
            jsonData: techlData,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    editWin.close();
                    gridStore.load();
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
     * 从工艺类名中删除工艺
     * @param {string} techCategoryId 工艺分类ID
     * @param {Object} parentNode 需要删除的工艺id数组
     */
    deleteTechnologyFormTechnologyCategory: function (techCategoryId, techIds, store) {
        Ext.Msg.confirm('提示', '是否从当前类目下移除该工艺？', callback);

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: mBomApiPath + 'api/eds/categories/' + techCategoryId + '/techs',
                    method: 'DELETE',
                    jsonData: techIds,
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (res) {
                        var responseMessage = Ext.JSON.decode(res.responseText);
                        var data = responseMessage.data;
                        if (responseMessage.success) {
                            Ext.Msg.alert('提示', "移除该工艺成功！", function () {
                                store.load();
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
     *添加routing的children的窗口
     * @param {Ext.data.Store} store 工艺已拥有的children
     * @param {Array} filterData 需要过滤的工艺的ID集合
     */
    addTechs: function (store, filterData, catagory) {
        Ext.create('CGP.mmaterialprocess.technologycategory.view.AddChildTech', {
            existStore: store,
            filterData: filterData,
            category: catagory
        }).show();
    },
    /**
     * 右键点击节点时显示菜单操作
     * @param {Ext.tree.Panel} view 树结构
     * @param {Node} record 选中的节点
     * @param {Event} e 事件对象
     * @param {String} parentId 父节点ID
     * @param {Boolean} isLeaf 是否叶子节点
     * @param {String} treeType 工艺视图类型
     */
    categoryEventMenu: function (view, record, e, parentId, isLeaf, treeType) {
        var me = this;
        var centerPanel = view.ownerCt.ownerCt.getComponent('centerPanel');
        var grid = null;
        if (centerPanel.getComponent('techGrid')) {
            grid = centerPanel.getComponent('techGrid').down('grid');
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
                },
                {
                    text: i18n.getKey('delete'),
                    disabledCls: 'menu-item-display-none',
                    hidden: !record.get('isLeaf'),
                    itemId: 'delete',
                    handler: function () {
                        me.deleteTechCategory(tree, record)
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
     * 修改工艺的类目
     * @param {String} materialId 工艺ID
     * @param {Ext.grid.Panel} grid 工艺表格视图
     * @param {Ext.tree.Panel} treePanel categoryTree
     * *@param {String} categoryId 类目ID
     */
    modifyCategory: function (materialId, grid, treePanel, categoryId) {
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
                            store: Ext.create('CGP.mmaterialprocess.technologycategory.store.Catalog'),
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
                    var category = form.getComponent('category').getValue();
                    if (form.isValid()) {
                        //修改物料类目
                        Ext.Ajax.request({
                            url: mBomApiPath + 'api/eds/technologies/' + materialId + '/category',
                            method: 'PUT',
                            jsonData: {
                                "categoryId": category._id
                            },
                            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                            success: function (res) {
                                var responseMessage = Ext.JSON.decode(res.responseText);
                                if (responseMessage.success) {
                                    Ext.Msg.alert('提示', '修改成功！');
                                    var categoryTree = Ext.getCmp('technologyTree');
                                    var treeStore = categoryTree.getStore();
                                    treeStore.load({
                                        callback: function (records) {
                                            categoryTree.expandAll();
                                        }
                                    });
                                    treeStore.on('load', function (store, node, records) {
                                        var moveNode = treeStore.getNodeById(category._id);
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
    deleteTechCategory: function (tree, record) {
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
                    Ext.Msg.alert('提示', "删除成功！", function () {
                        var refreshNode = parentNode.parentNode;
                        var treeStore = tree.getStore();
                        treeStore.load({
                            node: parentNode
                        });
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
            url: adminPath + 'api/materialCategories/' + categoryId + '/materials?page=1&limit=20',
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
            bbar: [
                '->',
                {
                    xtype: 'button',
                    text: i18n.getKey('confirm'),
                    handler: function () {
                        var win = this.ownerCt.ownerCt;
                        var categoryName = win.down('form').getComponent('name').getValue();
                        var parentId = categoryId == 'root' ? null : record.get('_id');
                        var jsonData = {
                            name: categoryName,
                            parent: {idReference: parentId, clazz: "com.qpp.qris.eds.domain.category.TechCategory"}
                        };
                        if (parentId == null) {
                            delete jsonData.parent;
                        }
                        jsonData.clazz = "com.qpp.qris.eds.domain.category.TechCategory";
                        var request = {
                            url: mBomApiPath + 'api/eds/categories/',
                            method: 'POST',
                            jsonData: jsonData,
                            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                            success: function (res) {
                                var responseMessage = Ext.JSON.decode(res.responseText);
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
                                            tree.getSelectionModel().select(newNode);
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
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    handler: function () {
                        this.ownerCt.ownerCt.close();
                    }
                }
            ]

        }).show();

    },
    /**
     * 移动的
     * @param tree
     */
    moveCategoryWin: function (tree) {
        Ext.create('CGP.mmaterialprocess.technologycategory.view.MoveCategoryWin', {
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
        var parent = '';
        if (targetNodeId != 'root') {
            parent = {idReference: targetNodeId, clazz: moveNode.get('clazz')};
        } else {
            parent = null;
        }
        var jsonData = {
            name: moveNode.get('name'),
            parent: parent,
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
            bbar: ['->', {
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
            }, {
                xtype: 'button',
                text: i18n.getKey('cancel'),
                handler: function (comp) {
                    comp.ownerCt.ownerCt.close();
                }
            }]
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
     * 批量修改工艺的类目
     * @param {Array} materialIdArr 需要修改类目的工艺Id数组
     * @param {Ext.grid.Panel} grid 工艺表格视图
     * @param {Ext.tree.Panel} treePanel categoryTree
     * @param {String} categoryId 工艺原类目Id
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
                    width: 400,
                    padding: 10,
                    height: 70,
                    items: [

                        {
                            value: categoryId,
                            allowBlank: false,
                            width: 350,
                            itemId: 'category',
                            fieldLabel: i18n.getKey('catalog'),
                            name: 'category',
                            xtype: 'uxtreecombohaspagingv2',
                            store: Ext.create('CGP.mmaterialprocess.technologycategory.store.Catalog'),
                            displayField: 'name',
                            valueField: '_id',
                            haveReset: true,
                            treeWidth: 350,
                            editable: false,
                            selType: 'rowmodel',
                            rootVisible: false,
                            selectChildren: false,
                            canSelectFolders: true,
                            ishiddenCheckSelected: true,
                            multiselect: false,
                            useRawValue: true,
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
                                    url: mBomApiPath + 'api/eds/technologies/' + materialIdArr[g] + '/category',
                                    method: 'PUT',
                                    jsonData: {
                                        "categoryId": category._id
                                    },
                                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                                    success: function (res) {
                                        var responseMessage = Ext.JSON.decode(res.responseText);
                                        if (responseMessage.success) {
                                            if (g == length - 1) {
                                                mask.hide();
                                                Ext.Msg.alert('提示', '修改成功！');
                                                var categoryTree = Ext.getCmp('technologyTree');
                                                var treeStore = categoryTree.getStore();
                                                treeStore.load({
                                                    callback: function (records) {
                                                        categoryTree.expandAll();
                                                    }
                                                });
                                                treeStore.on('load', function (store, node, records) {
                                                    var moveNode = treeStore.getNodeById(category._id);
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
            id: 'material' + '_edit' + '1',
            url: path + "partials/mmaterialprocess/material/edit.html?materialId=" + id + '&isLeaf=' + isLeaf + '&parentId=' + parentId + '&isOnly=true',
            title: i18n.getKey('materialInfo') + '(' + i18n.getKey('id') + ':' + id + ')',
            refresh: true
        })
    }
});
