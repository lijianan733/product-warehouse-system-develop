/**
 * @author nan
 * @date 2025/8/18
 * @description TODO
 */

Ext.define('CGP.product.view.productconfig.productviewconfig.view.navigationV4.controller.Controller', {

    domainToDTOMapping: {
        'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavItemConfig',
        'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavBar',
        'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavBar',
        'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavItemConfig',
        'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavItemConfig': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO',
        'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavBar': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO',
        'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavBar': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO',
        'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavItemConfig': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO'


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
        var infoTab = view.ownerCt.ownerCt.getComponent('infoForm');
        var tree = view.ownerCt;
        var id = record.getId();
        var navigationId = JSGetQueryString('navigationId');
        me.refreshData(record, infoTab, isLeaf, parentId, navigationId, tree);
        e.stopEvent();
        var types = {
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO': 'naviItem',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO': 'naviItem',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO': 'naviBar',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO': 'naviBar'
        };
        console.log(record);
        var addBtnDisabled = false;
        if (record.isLeaf() == false && record.get('clazz') == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO') {
            //可变尺寸的导航下面只能有一个导航项
            addBtnDisabled = true;
        }
        var menu = Ext.create('Ext.menu.Menu', {
            items: [
                {
                    text: i18n.getKey('add') + (types[record.get('clazz')] == 'naviItem' ? 'naviBar' : 'naviItem'),
                    itemId: 'add',
                    disabled: addBtnDisabled,
                    handler: function () {

                        var type = types[record.get('clazz')];
                        //添加新的子节点前，先保证当前编辑的数据完备
                        if (infoTab.isValid()) {
                            me.checkNaviItemType(type, record, tree, false, null);
                        } else {
                            Ext.Msg.alert('提示', '请先保存当前编辑内容');
                        }
                    }
                },
                {
                    text: i18n.getKey('delete'),
                    itemId: 'delete',
                    disabled: !record.isLeaf(),
                    handler: function () {
                        var treeStore = tree.getStore();
                        var parentNode = record.parentNode;
                        me.deleteNode(treeStore, infoTab, parentNode, navigationId, id);

                    }
                }
            ]
        });
        menu.showAt(e.getXY());
    }
    ,
    refreshData: function (record, infoTab, isLeaf, parentId, navigationId, tree) {
        JSSetLoading(true);
        Ext.Ajax.request({
            url: adminPath + 'api/navigationConfigDtos/v4/' + navigationId + '/navigations/' + record.get('id'),
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                if (responseMessage.success) {
                    infoTab.refreshData(responseMessage.data, record, tree)
                    JSSetLoading(false);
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
    ,
    checkNaviItemType: function (type, parentNode, tree, isRoot, addRootBar) {
        var me = this;
        var partnerNodeClazz = '';
        //加item时不能选类型
        var item = [];
        var clazz = parentNode.get('clazz');
        if (clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO') {
            item.push(
                {
                    width: 120,
                    boxLabel: i18n.getKey('dynamicNaviItem'),
                    name: 'navigationType',
                    inputValue: 'dynamicNaviItem',
                    checked: true
                },
                {
                    width: 120,
                    boxLabel: i18n.getKey('calendarNavItem'),
                    name: 'navigationType',
                    inputValue: 'calendarNavItem',
                    checked: false
                }
            );
        } else if (clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO') {
            item.push(
                {
                    width: 120,
                    boxLabel: i18n.getKey('fixNaviItem'),
                    name: 'navigationType',
                    inputValue: 'fixNaviItem',
                    checked: true
                }
            );
        } else {
            item.push({
                width: 120,
                boxLabel: i18n.getKey('fixNaviBar'),
                name: 'navigationType',
                inputValue: 'fixNaviBar',
                checked: true
            })
            item.push({
                width: 120,
                boxLabel: i18n.getKey('dynamicNaviBar'),
                name: 'navigationType',
                inputValue: 'dynamicNaviBar'
            })
        }
        Ext.create('Ext.window.Window', {
            modal: true,
            defaultType: 'radio', // each item will be a radio button
            width: 450,
            height: 150,
            title: i18n.getKey('choice') + i18n.getKey('type'),
            items: [
                {
                    xtype: 'radiogroup',
                    fieldLabel: i18n.getKey('navigation') + i18n.getKey('node') + i18n.getKey('type'),
                    padding: 15,
                    // Arrange radio buttons into two columns, distributed vertically
                    columns: 2,
                    columnWidth: 80,
                    itemId: 'navigationType',
                    vertical: true,
                    items: item
                }
            ],
            bbar: ['->', {
                text: i18n.getKey('confirm'),
                iconCls: 'icon_agree',
                handler: function () {
                    var win = this.ownerCt.ownerCt;
                    var navigationType = win.getComponent('navigationType').getValue().navigationType;
                    var store = tree.getStore();
                    win.close();
                    me.addNode(parentNode, tree, store, addRootBar, navigationType, isRoot)

                }
            }, {
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function () {
                    var win = this.ownerCt.ownerCt;
                    win.close();
                }
            }]
        }).show();
    }
    ,
    addNode: function (parentNode, treeView, treeStore, addRootBar, navigationType, isRoot) {
        var me = this;
        var navigationClazzs = {
            'fixNaviItem': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO',
            'fixNaviBar': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO',
            'dynamicNaviBar': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO',
            'dynamicNaviItem': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO',
            'calendarNavItem': 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.CalendarNavItemDTO'
        };
        var resultData = {};
        resultData.clazz == navigationClazzs[navigationType];
        if (!parentNode.isRoot()) {
            resultData.parent = parentNode.data;
        }
        resultData.clazz = navigationClazzs[navigationType];
        var containerBody = treeView.ownerCt;
        var mask = containerBody.setLoading();
        var navigationId = JSGetQueryString('navigationId');
        Ext.Ajax.request({
            url: adminPath + 'api/navigationConfigDtos/v4/' + navigationId + '/navigations',
            method: 'POST',
            jsonData: resultData,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    treeStore.load({
                        node: parentNode,
                        callback: function (records) {
                            parentNode.set('isLeaf', false);
                            parentNode.set('leaf', false);
                            parentNode.expand();

                            var newNode = treeStore.getNodeById(data.id);
                            treeView.getSelectionModel().select(newNode);
                            if (isRoot) {
                                addRootBar.setDisabled(true)
                            }
                        }
                    });
                    me.updateNavigationConfig(navigationId, mask);
                } else {
                    mask.hide();
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                mask.hide();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    }
    ,
    deleteNode: function (treeStore, infoForm, parentNode, navigationId, navigationNodeId) {
        var me = this;
        Ext.Msg.confirm('提示', '是否删除该节点？', callback);
        var mask = infoForm.ownerCt.setLoading();
        console.log('adfasdf')

        function callback(id) {
            if (id === 'yes') {
                Ext.Ajax.request({
                    url: adminPath + 'api/navigationConfigDtos/v4/' + navigationId + '/navigations/' + navigationNodeId,
                    method: 'DELETE',
                    headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
                    success: function (res) {
                        var responseMessage = Ext.JSON.decode(res.responseText);
                        var data = responseMessage.data;
                        if (responseMessage.success) {
                            Ext.Msg.alert('提示', "删除成功！");
                            //var rootNode = treeStore.getRootNode();
                            treeStore.load({
                                node: parentNode,
                                callback: function (records) {
                                    console.log('are')
                                    parentNode.isLeaf();
                                    if (records.length == 0) {
                                        parentNode.data.leaf = true;
                                        if (parentNode.isRoot() == true) {
                                            var navigationTree = infoForm.ownerCt.items.items[0];
                                            var addRootNodeBtn = navigationTree.getDockedItems('toolbar[dock="top"]')[0].getComponent('addRootNodeBtn');
                                            addRootNodeBtn.setDisabled(false);
                                        }
                                    }
                                }
                            });
                            infoForm.removeAll();
                            infoForm.down('toolbar').getComponent('btnSave').setDisabled(true);
                            me.updateNavigationConfig(navigationId, mask);
                        } else {
                            mask.hide();
                            Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                        }
                    },
                    failure: function (resp) {
                        mask.hide();
                        var response = Ext.JSON.decode(resp.responseText);
                        Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
                    }
                })
            }
        }
    }
    ,
    updateNode: function (record, treeView, treeStore, navigationId, navigationNodeId, updateData) {
        var me = this;
        var mask = treeView.ownerCt.setLoading();
        Ext.Ajax.request({
            url: adminPath + 'api/navigationConfigDtos/v4/' + navigationId + '/navigations/' + navigationNodeId,
            method: 'PUT',
            jsonData: updateData,
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var data = responseMessage.data;
                if (responseMessage.success) {
                    var parentNode = record.parentNode;
                    treeStore.load({
                        node: parentNode,
                        callback: function (records) {
                            parentNode.set('isLeaf', false);
                            parentNode.set('leaf', false);
                            parentNode.expand();
                            var newNode = treeStore.getNodeById(navigationNodeId);
                            treeView.tree.getSelectionModel().select(newNode);
                            me.updateNavigationConfig(navigationId, mask);
                        }
                    });
                } else {
                    mask.hide();
                    Ext.Msg.alert('提示', '请求错误：' + responseMessage.data.message)
                }
            },
            failure: function (resp) {
                mask.hide();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    }
    ,
    updateNavigationConfig: function (navigationDTOId, mask) {
        var me = this;
        Ext.Ajax.request({
            url: adminPath + 'api/navigationConfigDtos/v4/' + JSGetQueryString('navigationId'),
            method: 'GET',
            headers: {Authorization: 'Bearer ' + Ext.util.Cookies.get('token')},
            success: function (res) {
                var responseMessage = Ext.JSON.decode(res.responseText);
                var navigationDTO = responseMessage.data;
                if (responseMessage.success) {
                    me.dataTransform(navigationDTO, mask);
                } else {
                    mask.hide();
                    Ext.Msg.alert('提示', '保存失败，DTO转换失败！')
                }
            },
            failure: function (resp) {
                mask.hide();
                var response = Ext.JSON.decode(resp.responseText);
                Ext.Msg.alert(i18n.getKey('requestFailed'), response.data.message);
            }
        });
    },
    /**
     * DTO转换成domain
     * @param navigationDTO
     * @param mask
     */
    dataTransform: function (navigationDTO, mask) {
        var me = this;
        var navigationDomain = navigationDTO.navigationConfigDomain;
        me.deleteEmptyReference(navigationDTO.navigations);
        var navigations = [];
        Ext.each(navigationDTO.navigations, function (navigation) {
            navigations.push(JSON.parse(JSON.stringify(navigation)));
        });
        var navBarList = [];
        if (!Ext.isEmpty(navigations)) {
            navBarList = me.dataStructureCreate(navigations);
        }
        navigationDomain.navBarList = navBarList;
        navigationDTO.navigationConfigDomain = navigationDomain;
        var url = adminPath + 'api/navigationConfigDtos/v4/' + JSGetQueryString('navigationId');
        JSAjaxRequest(url, 'PUT', true, navigationDTO, false, function (require, success, response) {
            if (success) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert('提示', '保存成功！');
                    mask.hide();
                }
            }
        })
    },
    /**
     * 处理导航树结构中，删除了某个节点，但该节点有其他节点引用到，导致数据错误
     */
    deleteEmptyReference: function (navigations) {
        var ids = [];
        for (var i = 0; i < navigations.length; i++) {
            ids.push(navigations[i].id);
        }
        for (var i = 0; i < navigations.length; i++) {
            var item = navigations[i];
            if (item.previewItem) {//有该字段的才进行处理
                if (Ext.Array.contains(ids, item.previewItem.referenceId)) {
                } else {
                    delete navigations[i].previewItem;
                }
            }
        }
    },
    /**
     * 使用日历导航的界面数据，组成特定的domain数据
     * @param DTO
     */
    builderCalendarNavItem: function (dto) {
        var starMonthExpresion = '';
        if (dto.startMonthValueRules && dto.startMonthValueRules.length > 0) {

            var controller = Ext.create('CGP.common.condition.controller.Controller', {
                contentAttributeStore: Ext.StoreManager.get('contentAttributeStore')
            });
            var valueEx = controller.builderExpression(dto.startMonthValueRules, 'Number');
            starMonthExpresion = valueEx.expression;
            starMonthExpresion = starMonthExpresion.expression;
        } else {
            dto.startMonthValueRules = [];
        }
        var displayNameExpression = "function expression(args){" +
            "var index=args.context['index'];" +
            "var valueObj=JSON.parse(args.context['value']);" +
            "var getStartMonth=" + starMonthExpresion + ';' +
            "if(index==0){" +
            "return valueObj.cover;" +
            "}else{" +
            "var startMonth=getStartMonth(args);" +
            "startMonth=startMonth.split('-');" +
            "var months=valueObj.months," +
            "month=startMonth[1]," +
            "year=startMonth[0]," +
            "date=new Date(year,Number(month)+index-2);" +
            "var result=valueObj.format.replace(/\{month\}/,months[date.getMonth()]);" +
            "result=result.replace(/\{year\}/,date.getFullYear());return result}};";
        var displayNameKeysExpression = "function expression(args) {return '" + dto.multilingualKey + "'};";
        var domain = {
            'id': dto.id,
            "clazz": "com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavItemConfig",
            "description": dto.description,
            "displayNameExpression": dto.startMonthValueRules.length > 0 ? {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "String",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": displayNameExpression,
                "multilingualKey": "com.qpp.cgp.expression.Expression",
            } : null,
            "displayNameKeysExpression": dto.multilingualKey ? {
                "clazz": "com.qpp.cgp.expression.Expression",
                "resultType": "String",
                "expressionEngine": "JavaScript",
                "inputs": [],
                "expression": displayNameKeysExpression,
                "multilingualKey": "com.qpp.cgp.expression.Expression"
            } : null,
            'imageLibGroupId': dto.imageLibGroupId,
            'randomRuleGroupId': dto.randomRuleGroupId,
            'imagePathExpression': dto.imagePathExpression,
            "showWhenPreview": dto.showWhenPreview,
            "targetSelector": dto.targetSelector,
            "navItemIndexExpression": dto.navItemIndexExpression,
        };
        return Ext.Object.merge(dto, domain);
    },
    /**
     * 处理导航节点数组的转换
     * @param navigations
     * @returns {any[]}
     */
    dataStructureCreate: function (navigations) {
        var controller = this;

        function DecisionTree(data) {
            this.data = data;
        }

        var navigationDomainClazzs = {
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavItemConfig',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavBar',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavBar',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavItemConfig',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.CalendarNavItemDTO': 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavItemConfig'

        };

        DecisionTree.prototype.allPaths = function () {
            var self = this;

            function depthFirstPreOrder(node, paths, position) {
                var i, count, path;
                var children = self.children(node);

                //对CalendarNavItemDTO的数据进行特殊处理，转换成对应的结构
                if (node.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.CalendarNavItemDTO') {
                    node = controller.builderCalendarNavItem(node);
                } else {
                    node.clazz = navigationDomainClazzs[node.clazz];
                }
                if (node.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavItemConfig' ||
                    node.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavItemConfig') {
                    if (!Ext.isEmpty(node.index)) {
                        node.index = node.index;
                    }
                } else {
                    //导航栏类型
                    if (node.parent != null) {
                        node.parentId = node.parent.id;
                    } else {
                        node.parentId = 0;
                    }
                }
                delete node.parent;
                if (children.length > 0) {
                    for (i = 0, count = children.length; i < count; i++) {
                        child = children[i];

                        if (i > 0) {
                            position.pop();
                        }
                        position.push(child);

                        depthFirstPreOrder(child, paths, position);

                        if (i == count - 1) {
                            position.pop();
                        }
                    }
                    path = children.map(function (current) {
                        var record = current;
                        return record;
                    });
                    if (node.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavBar') {
                        node.navItemList = path;
                        paths.push(node);
                    } else if (node.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavBar') {
                        node.navItemConfig = path[0];
                        paths.push(node);
                    }
                } else {
                    if (node.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavBar'
                        || node.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavBar') {
                        paths.push(node);
                    } else {
                    }

                }
            }

            var root = this.root();

            var paths = new Array(), position = new Array();

            depthFirstPreOrder(root, paths, position);

            return paths;
        };

        DecisionTree.prototype.children = function (node) {
            return this.data.filter(function (currentValue) {
                var parentId;
                if (currentValue.parent != null) {
                    parentId = currentValue.parent.id;
                }
                var isOK = (parentId === node.id);
                return isOK;
            });
        };

        DecisionTree.prototype.root = function () {
            var arrRoot = this.data.filter(function (currentValue) {
                var isOK = (Ext.isEmpty(currentValue.parent) || currentValue.parent.id == 0);
                return isOK;
            });
            return arrRoot[0];
        };

        var tree = new DecisionTree(navigations);

        var paths = tree.allPaths();
        console.log(paths);
        return paths;
    }
    ,
    getSimplifyBom: function (productViewConfigId, component, selectorType, targetSelect) {
        var win = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV4.view.IdTargetSelectorWindow', {
            productViewConfigId: productViewConfigId,
            idTextField: component,
            selectorType: selectorType,
            targetSelect: targetSelect
        });
        win.show();
    }
    ,
    /**
     * JSON配置转DTO
     * @constructor
     */
    navigationJSONToDTO: function (JSONData, DTO) {
        var controller = this;
        var DTO = {
            clazz: "com.qpp.cgp.domain.product.config.view.navigation.dto.v4.NavigationConfigDTO",
            navigationConfigDomain: JSONData,
            navigations: [],
            productConfigViewId: JSONData.productConfigViewId,
            _id: DTO ? DTO._id : null
        }
        var navigations = [];
        if (JSONData.navBarList) {
            for (var i = 0; i < JSONData.navBarList.length; i++) {
                var navBar = JSONData.navBarList[i];
                //在他们的子中找到对应的id,的clazz
                var parentClazz = '';
                if (navBar.parentId) {
                    for (var j = 0; j < JSONData.navBarList.length; j++) {
                        if (JSONData.navBarList[j].clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.FixedNavBar') {
                            if (JSONData.navBarList[j].navItemList) {
                                for (var k = 0; k < JSONData.navBarList[j].navItemList.length; k++) {
                                    if (navBar.parentId == JSONData.navBarList[j].navItemList[k].id) {
                                        parentClazz = controller.domainToDTOMapping[JSONData.navBarList[j].navItemList[k].clazz];
                                        break;
                                    }
                                }
                            }
                        } else {
                            if (JSONData.navBarList[j].navItemConfig && navBar.parentId == JSONData.navBarList[j].navItemConfig.id) {
                                parentClazz = controller.domainToDTOMapping[JSONData.navBarList[j].navItemConfig.clazz]
                                break;
                            }
                        }
                    }
                } else {
                    //处理根节点
                    if (navBar.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.DynamicNavBar') {
                        parentClazz = 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO'
                    } else {
                        parentClazz = 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO'
                    }
                }
                navigations.push({
                    clazz: controller.domainToDTOMapping[navBar.clazz],
                    description: navBar.description || ('导航栏_' + navBar.id),
                    id: navBar.id,
                    isOrderly: navBar.isOrderly || false,
                    parent: {//处理parentId为0和改字段不存在的情况
                        clazz: parentClazz,
                        id: navBar.parentId || 0
                    },
                });
                //固定的可以有多个
                if (navBar.navItemList) {
                    for (var j = 0; j < navBar.navItemList.length; j++) {
                        var navItem = navBar.navItemList[j];
                        navigations.push({
                            id: navItem.id,
                            clazz: "com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO",
                            displayNameKey: navItem.displayNameKey,
                            parent: {
                                id: navBar.id,
                                clazz: "com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO"
                            },
                            index: navItem.index,
                            previewItem: navItem.previewItem,
                            showWhenPreview: navItem.showWhenPreview,
                            targetSelector: navItem.targetSelector,
                            imagePath: navItem.imagePath
                        });
                    }
                }
                //可变尺寸的仅有一个
                if (navBar.navItemConfig) {
                    navigations.push({
                        id: navBar.navItemConfig.id,
                        clazz: controller.domainToDTOMapping[navBar.navItemConfig.clazz],
                        parent: {
                            clazz: "com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO",
                            id: navBar.id
                        },
                        navItemIndexExpression: navBar.navItemConfig.navItemIndexExpression,
                        displayNameExpression: navBar.navItemConfig.displayNameExpression,
                        displayNameKeysExpression: navBar.navItemConfig.displayNameKeysExpression,
                        previewItem: navBar.navItemConfig.previewItem,
                        showWhenPreview: navBar.navItemConfig.showWhenPreview,
                        targetSelector: navBar.navItemConfig.targetSelector,
                        imagePathExpression: navBar.navItemConfig.imagePathExpression
                    });
                }
            }
        }
        DTO.navigations = navigations;
        console.log(DTO);
        return DTO;
    }
    ,
    /**
     *根据productViewId获取导航数据
     */
    getNavigationConfig: function (productConfigViewId) {
        var result = null;
        var filter = [{"name": "productConfigViewId", "value": productConfigViewId, "type": "number"}];
        var url = encodeURI(adminPath + 'api/navigationConfigs/v4?page=1&limit=23&filter=' + Ext.JSON.encode(filter));
        Ext.Ajax.request({
            url: url,
            method: 'GET',
            async: false,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data.content[0];
                } else {
                }
            }
        })
        return result;
    }
    ,
    /**
     *直接操作DTO数据进行修改
     * @param data
     * @param win
     * @param productConfigViewId
     */
    saveNavigationDTOConfig: function (data, productConfigViewId, win) {
        var id = data._id;
        var method = 'POST';
        var url = adminPath + 'api/navigationConfigDtos/v4';
        if (id) {
            method = 'PUT';
            url = adminPath + 'api/navigationConfigDtos/v4/' + id;
        }
        data.productConfigViewId = productConfigViewId;
        JSAjaxRequest(url, method, false, data, i18n.getKey('saveSuccess'), function (require, success, response) {
            win.close();

        })
    }
    ,
    saveNavigationDomainConfig: function (jsonData) {
        var controller = this;
        var url = '';
        var method = '';
        var message = '';
        var result = true;
        if (jsonData._id) {
            url = adminPath + 'api/navigationConfigs/v4/' + jsonData._id;
            method = 'PUT';
            message = i18n.getKey('modifySuccess');
        } else {
            url = adminPath + 'api/navigationConfigs/v4';
            method = 'POST';
            message = i18n.getKey('addsuccessful');
        }
        JSAjaxRequest(url, method, false, jsonData, message, function (require, success, response) {
            result = success;
        });
        return result;
    }
    ,

    /**
     * 直接通过json数据进修改Navigation
     * @param productViewConfigId
     */
    editNavigationConfigByJSON: function (productViewConfigId, isLock) {
        var controller = this;
        var navigation = '';
        navigation = controller.getNavigationConfig(productViewConfigId);
        if (Ext.isEmpty(navigation)) {
            navigation = {
                "clazz": "com.qpp.cgp.domain.product.config.view.navigation.config.v4.NavigationConfig",
                "productConfigViewId": productViewConfigId,
            }
        }
        JSShowJsonDataV2(navigation, i18n.getKey('compile') + '_' + i18n.getKey('navigation') + '(无法添加视图界面中没有的配置项)', null, {
            editable: isLock ? false : true,
            showValue: true,
            readOnly: isLock ? true : false,
            bbar: {
                hidden: isLock ? true : false,
                items: ['->', {
                    xtype: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_agree',
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var JSONData = win.getValue();
                        //v3不转换domain数据
                        var result = controller.saveNavigationDomainConfig(JSONData);
                        if (result) {
                            win.close();
                        }
                        /*   try {
                               var DTOData = controller.navigationJSONToDTO(JSONData, controller.getNavigationDTOConfig(productViewConfigId, false));
                               controller.saveNavigationDTOConfig(DTOData, productViewConfigId, win);
                           } catch (e) {
                               Ext.Msg.alert(i18n.getKey('prompt'), e.message);
                           }*/
                    }
                }, {
                    xtype: 'button',
                    iconCls: "icon_cancel",
                    text: i18n.getKey('cancel'),
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close();
                    }
                }]
            }

        });
    },
    checkHaveNavigationV3: function (productViewConfigId, builderConfigTab, productBomConfigId) {
        var url = (adminPath + 'api/navigationConfigDtos/v4' +
            '?page=1&limit=25&filter=[{"name":"productConfigViewId","value":"' + productViewConfigId + '","type":"number"}]');
        JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var data = responseText.data.content[0];
                    if (data) {
                        var navigationId = data._id;
                        var haveRootNode = !Ext.isEmpty(data.navigations);
                        builderConfigTab.managerNavigationTreeV4(productViewConfigId, navigationId, haveRootNode, productBomConfigId);
                    } else {
                        Ext.Msg.confirm(i18n.getKey('prompt'), '当前的导航配置为空，是否新建该配置？', function (select) {
                            if (select == 'yes') {
                                var url = adminPath + 'api/navigationConfigDtos/v4';
                                var jsonData = {
                                    "navigationConfigDomain": {
                                        "productConfigViewId": productViewConfigId,
                                        "navBarList": [],
                                        "clazz": "com.qpp.cgp.domain.product.config.view.navigation.config.v4.NavigationConfig"
                                    },
                                    "productConfigViewId": productViewConfigId,
                                    "navigations": [],
                                    "clazz": "com.qpp.cgp.domain.product.config.view.navigation.dto.v4.NavigationConfigDTO"
                                };
                                JSAjaxRequest(url, "POST", false, jsonData, null, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText);
                                        if (responseText.success) {
                                            var data = responseText.data;
                                            var navigationId = data._id;
                                            var haveRootNode = false;
                                            builderConfigTab.managerNavigationTreeV4(productViewConfigId, navigationId, haveRootNode, productBomConfigId);
                                        }
                                    }
                                });
                            } else {

                                return;

                            }
                        })
                    }
                }
            }
        });
    }
    ,
    /**
     * 获取到导航DTO配置
     * @param productConfigViewId
     * @returns {*}
     */
    getNavigationDTOConfig: function (productConfigViewId, async) {
        var result = null;
        var filter = [{"name": "productConfigViewId", "value": productConfigViewId, "type": "number"}];
        var url = encodeURI(adminPath + 'api/navigationConfigDtos/v4?page=1&limit=23&filter=' + Ext.JSON.encode(filter));
        Ext.Ajax.request({
            url: url,
            method: 'GET',
            async: async,
            headers: {
                Authorization: 'Bearer ' + Ext.util.Cookies.get('token')
            },
            success: function (response) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    result = responseMessage.data.content[0];
                } else {
                }
            }
        })
        return result;
    },
    /**
     * @param dto
     * @returns {{expression: string, inputs: [], clazz: string, resultType: string}}
     */
    builderExpression: function (dto) {
        var dtoData = dto;
        var controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.productmaterialmappingV3.controller.Controller');
        var skuAttributeStore = Ext.data.StoreManager.get('skuAttributeStore');
        var expression = '';
        var elseExpression = '';
        var noConditionExpression = '';
        var getOutValueStr = function (data) {
            var outputValue = null;
            if (data.outputValue.clazz == 'com.qpp.cgp.domain.executecondition.operation.value.ProductAttributeValue') {
                var qtyValueType = data.qtyValueType;
                if (qtyValueType == 'Fix') {
                    outputValue = 'args.context[\'' + data.outputValue.attributeId + '\']';
                } else {
                    //选项型数据
                    outputValue = 'args.context[\'' + data.outputValue.attributeId + 'optionValue' + '\']';
                }
            } else {
                outputValue = data.outputValue.value;
            }
            //多一个封面页
            return outputValue;
        }
        for (var i = 0; i < dtoData.length; i++) {//遍历某一属性下的值配置
            //获取outputValue
            var outputValue = getOutValueStr(dtoData[i]);
            if (Ext.isEmpty(dtoData[i].condition) || (dtoData[i].condition.conditionType == 'normal' && Ext.isEmpty(dtoData[i].condition.operation.operations))) {
                //无添加执行
                noConditionExpression = 'return ' + outputValue + ';';
            } else {
                if (dtoData[i].condition.conditionType == 'else') {
                    //else
                    elseExpression = 'return ' + outputValue + ';';
                } else if (dtoData[i].condition && dtoData[i].condition.operation.operations.length > 0 || dtoData[i].condition.conditionType == 'custom') {
                    //有条件
                    expression += 'if(' + controller.dealExpressionController.calculateBaseOperation(dtoData[i].condition.operation, skuAttributeStore) + '){return ' + outputValue + '};';
                }
            }
        }
        if (noConditionExpression) {
            expression = noConditionExpression;
        } else if (elseExpression) {
            expression += elseExpression;
        }
        var extraFunString = controller.extraFunString;
        if (!controller.isNeedAddIsContained(expression)) {
            extraFunString = '';
        }
        var result = {
            "clazz": "com.qpp.cgp.expression.Expression",
            "resultType": 'Number',
            "inputs": [],
            "expression": 'function expression(args) {' +
                extraFunString +
                expression +
                '}'
        };
        console.log(result);
        return result;
    },

    //查询
    getQuery: function (url) {
        var data = [];

        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true);
        return data;
    },

    /**
     * 删除v3的导航配置和Builderview
     */
    deleteV3Config: function (productViewConfigId) {
        var isValid = true;
        var message = '';
        var deleteConfig = function (id) {
            var url = adminPath + `api/navigationConfigDtos/v3/${id}`;
            JSAjaxRequest(url, "DELETE", false, null, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                    } else {
                        isValid = false;
                    }
                } else {
                    isValid = false;
                }
            });
        };
        var deleteConfig2 = function (id) {
            var url = adminPath + `api/builderViewConfigDtos/v3/${id}`;
            JSAjaxRequest(url, "DELETE", false, null, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                    } else {
                        isValid = false;
                    }
                } else {
                    isValid = false;
                }
            });
        };
        //删除导航
        var url = (adminPath + 'api/navigationConfigDtos/v3' +
            '?page=1&limit=25&filter=[{"name":"productConfigViewId","value":"' + productViewConfigId + '","type":"number"}]');
        JSAjaxRequest(url, "GET", false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var data = responseText.data.content[0];
                    if (data) {
                        var navigationId = data._id;
                        deleteConfig(navigationId);
                        message += '删除导航配置V3完成;';
                    }
                }
            }
        });
        //删除BuilderView
        var filter = [{"name": "productConfigViewId", "value": productViewConfigId, "type": "number"}];
        var url2 = adminPath + 'api/builderViewConfigDtos/v3?page=1&limit=23&filter=' + Ext.JSON.encode(filter);
        JSAjaxRequest(url2, "GET", false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var data = responseText.data.content;
                    if (data.length > 0) {
                        data.map(function (item) {
                            if (item.structVersion != 'v4') {
                                deleteConfig2(item._id);
                                message += '删除BuilderView配置V3完成;';
                            }
                        });
                    }
                }
            }
        });


        Ext.Msg.alert('提示', message || '无需要删除的V3配置');

    }
})
