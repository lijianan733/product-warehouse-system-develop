/**
 * @Description:合并导航的panel
 * @author nan
 * @date 2024/4/2
 */
Ext.define('CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.MergeNavigateConfigPanel', {
    extend: 'Ext.panel.Panel',
    layout: 'hbox',
    alias: 'widget.merge_navigate_config_panel',
    targetNavigateConfig: null,//产品导航配置原始数据
    sourceNavigateConfig: null,//
    getValue: function () {
        var panel = this;
        var rightPanel = panel.getComponent('rightPanel');
        var rootNode = rightPanel.getRootNode();
        var nodes = [];
        rootNode.cascadeBy(function (node) {
            if (!node.isRoot()) {
                if (node.parentNode && node.parentNode.isRoot() == false) {
                    node.raw.parent = {
                        clazz: node.parentNode.raw.clazz,
                        id: node.parentNode.raw.id
                    };
                }
                nodes.push(node.raw);
            }
        });

        var navigationDTO = Ext.clone(panel.targetNavigateConfig);
        var navBarList = [];
        navBarList = navBarList.concat(panel.sourceNavigateConfig.navigationConfigDomain.navBarList);
        navBarList = navBarList.concat(panel.targetNavigateConfig.navigationConfigDomain.navBarList);
        //先取出所有bar节点，去除navItemList
        var barDomainArr = [];
        var itemDomainArr = [];
        //找出所有DTO对应的domain节点
        nodes.map(function (DTOItem) {
            //在两个旧配置中查找出对应节点配置
            for (var i = 0; i < navBarList.length; i++) {
                var bar = navBarList[i];
                if (DTOItem.id == bar.id) {//查找bar
                    var count = barDomainArr.push(Ext.clone(bar));
                    //重新指定parentId
                    if (DTOItem.parent) {
                        barDomainArr[count - 1].parentId = DTOItem.parent.id;
                    }
                    delete barDomainArr[count - 1].navItemList;
                    delete barDomainArr[count - 1].navItemConfig;
                } else { //查找item
                    var itemArr = [];
                    if (bar.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.FixedNavBar') {
                        itemArr = bar.navItemList;
                    } else if (bar.navItemConfig) {
                        //动态导航
                        itemArr = [bar.navItemConfig];
                    }
                    itemArr?.map(function (barItem) {
                        if (barItem.id == DTOItem.id) {
                            itemDomainArr.push(Ext.clone(barItem));
                        }
                    });
                }
            }
        });
        //重新填充子节点
        var itemArr = [
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.FixedNavItemDTO',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.DynamicNavItemDTO',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.CalendarNavItemDTO',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO',
            'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.CalendarNavItemDTO'
        ];
        nodes.map(function (node) {
            if (Ext.Array.contains(itemArr, node.clazz)) {
                var parentId = node.parent.id;
                //找对应的item domain
                var itemDomain = null;
                itemDomainArr.map(function (item) {
                    if (item.id == node.id) {
                        itemDomain = item;
                    }
                });
                //找对应的bar domain
                barDomainArr.map(function (item) {
                    if (item.id == parentId) {
                        if (item.clazz == 'com.qpp.cgp.domain.product.config.view.navigation.config.v3.FixedNavBar') {
                            item.navItemList = item.navItemList || [];
                            item.navItemList.push(itemDomain);
                        } else {
                            item.navItemConfig = itemDomain;
                        }
                    }
                });
            }
        });
        //根据DTO的数据确定parentId
        //再重新填充navItemList数据
        navigationDTO.navigations = nodes;
        navigationDTO.navigationConfigDomain.navBarList = barDomainArr;
        console.log(navigationDTO);
        return navigationDTO;
    },
    initComponent: function () {
        var me = this;
        Ext.define('localModel', {
            extend: 'Ext.data.Model',
            idProperty: 'id',
            fields: [
                {
                    name: 'id',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string'
                },
                {
                    name: 'parent',
                    type: 'object'
                },
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'isLeaf',
                    type: 'boolean'
                },
                {
                    name: 'leaf',
                    type: 'boolean',
                    convert: function (value, record) {
                        return false;
                    }
                },
                {
                    name: 'icon',
                    type: 'string',
                    convert: function (value, record) {
                        if (record.get('clazz').indexOf('NavBar') != -1) {
                            return path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_green.png';
                        } else {
                            return path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_orange.png';
                        }
                    }
                }
            ]
        });
        var store1 = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV3.store.NavigationStore', {
            model: 'localModel',
            autoLoad: false,
            navigationId: '',
            root: {
                id: 0,
                name: 'root'
            },

        });
        var store2 = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV3.store.NavigationStore', {
            model: 'localModel',
            autoLoad: false,
            navigationId: '',
            root: {
                id: 0,
                name: 'root'
            },
        });
        me.tbar = {
            style: {
                borderColor: '#157fcc'
            },
            items: [
                {
                    xtype: 'button',
                    iconCls: 'icon_help',
                    text: '节点拖拽规则',
                    handler: function () {
                        var arr = [
                            '固定导航栏下只能放固定导航项',
                            '动态导航栏下只能放动态导航项',
                            '固定导航栏下能放多个固定导航项',
                            '动态导航栏下只能存在一个动态导航项',
                            '导航项下面可以放固定导航栏或动态导航栏'
                        ];
                        var win = Ext.create('Ext.window.Window', {
                            layout: 'fit',
                            modal: true,
                            constrain: true,
                            width: 320,
                            title: '规则',
                            html: JSCreateListDom(arr, 'list-style-position: inside; list-style-type: decimal;margin: 5px 25px;')
                        });
                        win.show();
                    }
                },
                {
                    xtype: 'displayfield',
                    fieldStyle: {
                        display: 'flex'
                    },
                    value: `<img src="${path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_green.png'}"/>导航栏节点`
                },
                {
                    xtype: 'displayfield',
                    fieldStyle: {
                        display: 'flex'
                    },
                    value: `<img src="${path + 'ClientLibs/extjs/resources/themes/images/shared/fam/tag_orange.png'}"/>导航项节点`
                }
            ]
        };
        me.items = [
            {
                xtype: 'treepanel',
                height: '100%',
                flex: 1,
                store: store1,
                region: 'west',
                split: true,
                itemId: 'leftPanel',
                rootVisible: false,
                viewConfig: {
                    plugins: {
                        ptype: "treeviewdragdrop",
                        dragGroup: 'a',
                        dropGroup: 'a',
                    },
                },
                columns: [
                    {
                        xtype: 'treecolumn',
                        text: i18n.getKey('子产品导航配置'),
                        flex: 3,
                        dataIndex: 'name',
                        renderer: function (value, metadata, record) {
                            var name = !Ext.isEmpty(record.get("description")) ? record.get("description") : record.get("displayNameKey");
                            return name + '<' + record.get('id') + '>' + '[' + i18n.getKey(record.get('clazz').split('.').pop()) + ']';
                        }
                    }
                ],
            },
            {
                xtype: 'treepanel',
                height: '100%',
                flex: 1,
                store: store2,
                region: 'center',
                rootVisible: false,
                itemId: "rightPanel",
                viewConfig: {
                    plugins: [
                        {
                            ptype: "treeviewdragdrop",
                            enableDrag: true,
                            allowContainerDrops: true,
                            enableDrop: true,
                            dragGroup: 'a',
                            dropGroup: 'b',
                            dragZoneCfg: {
                                onDragOver: function (e, id) {
                                    var target = this.cachedTarget || Ext.dd.DragDropManager.getDDById(id),
                                        status;
                                    if (this.beforeDragOver(target, e, id) !== false) {
                                        if (target.isNotifyTarget) {
                                            //改变状态
                                            status = target.notifyOver(this, e, this.dragData);
                                            console.log(status)
                                            this.proxy.setStatus(status);
                                        }
                                        if (this.afterDragOver) {
                                            this.afterDragOver(target, e, id);
                                        }
                                    }
                                },
                            },
                            dropZoneCfg: {}
                        },

                    ],
                    listeners: {
                        /**
                         *
                         * @param targetNode
                         * @param operator The drop position, "before", "after" or "append",
                         * @param data
                         * @returns {boolean}
                         */
                        nodedragover: function (targetNode, operator, DDInfo) {
                            var sourceNode = DDInfo.records[0];//Arr
                            //对应类型的节点规则
                            //导航bar下面只能放item,item下面只能放bar
                            //item下面可以放动态或者固定的bar
                            //固定bar的只能放固定的item，动态的bar只能放动态的item
                            //可变的bar下面只能有一个可变的item
                            //数量控制
                            //判断操作类型，如果是append
                            //特殊判断，不能添加重复的id节点
                            //以前的append只能加到非叶子节点

                            var barArr = [
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.FixedNavBarDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.DynamicNavBarDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO',
                            ];
                            var itemArr = [
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.FixedNavItemDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.DynamicNavItemDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.CalendarNavItemDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO',
                                'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.CalendarNavItemDTO'
                            ];
                            var isValid = false;
                            var judge = function (targetNode, sourceNode) {
                                var sourceNodeClazz = sourceNode.get('clazz');
                                var targetNodeClazz = targetNode.get('clazz');
                                if (Ext.Array.contains(barArr, sourceNodeClazz) && Ext.Array.contains(itemArr, targetNodeClazz)) {
                                    //bar移动到item
                                    isValid = true;
                                } else if (Ext.Array.contains(itemArr, sourceNodeClazz) && Ext.Array.contains(barArr, targetNodeClazz)) {
                                    //item只能放到对应类型的bar下
                                    if ((sourceNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.FixedNavItemDTO'
                                            && targetNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.FixedNavBarDTO') ||
                                        (sourceNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavItemDTO'
                                            && targetNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.FixedNavBarDTO')) {
                                        isValid = true;
                                    } else if (sourceNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.DynamicNavItemDTO' ||
                                        sourceNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.CalendarNavItemDTO' ||
                                        sourceNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavItemDTO' ||
                                        sourceNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.CalendarNavItemDTO') {
                                        //放到可变尺寸的下面
                                        if (targetNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v3.DynamicNavBarDTO' ||
                                            targetNodeClazz == 'com.qpp.cgp.domain.product.config.view.navigation.dto.v4.DynamicNavBarDTO') {
                                            //可变尺寸的bar只能有一个item
                                            if (targetNode.childNodes.length == 0) {
                                                isValid = true;
                                            } else {
                                                isValid = false;
                                            }
                                        }
                                    }
                                } else {
                                    isValid = false;
                                }
                            }
                            if (operator == 'append') {
                                judge(targetNode, sourceNode);
                            } else if (operator == 'before' || operator == 'after') {
                                targetNode = targetNode.parentNode;
                                judge(targetNode, sourceNode);
                            }
                            console.log('nodedragover：' + isValid);
                            return isValid;
                        },
                        afterrender: function () {
                            var view = this;
                            new Ext.tree.ViewDropZone({
                                view: view,
                                ddGroup: 'a',
                                allowContainerDrops: view.allowContainerDrops,
                                appendOnly: view.appendOnly,
                                allowParentInserts: view.allowParentInserts,
                                expandDelay: view.expandDelay,
                                dropHighlightColor: view.nodeHighlightColor,
                                dropHighlight: view.nodeHighlightOnDrop,
                                sortOnDrop: view.sortOnDrop,
                                containerScroll: view.containerScroll
                            });
                        }
                    }
                },
                columns: [
                    {
                        xtype: 'treecolumn',
                        text: i18n.getKey('当前产品导航配置'),
                        flex: 3,
                        dataIndex: 'name',
                        renderer: function (value, metadata, record) {
                            var name = !Ext.isEmpty(record.get("description")) ? record.get("description") : record.get("displayNameKey");
                            return name + '<' + record.get('id') + '>' + '[' + i18n.getKey(record.get('clazz').split('.').pop()) + ']';
                        }
                    }
                ],
            },
        ];
        me.callParent();
    },
    /**
     * 导航配置id
     * @param sourceViewId
     * @param targetViewId
     */
    refreshData: function (sourceViewId, targetViewId) {
        var me = this;
        me.targetNavigateConfig = null;
        var leftPanel = me.getComponent('leftPanel');
        var rightPanel = me.getComponent('rightPanel');
        leftPanel.store.getRootNode().removeAll();
        rightPanel.store.getRootNode().removeAll();
        //根据ViewConfigId查找导航配置id
        //如果目标有v4导航配置，则需要全取v4,v3全取v3

        var version = 'v3';

        var setRightV4 = function () {
            var targetUrl = adminPath + 'api/navigationConfigDtos/v4' + '' +
                '?page=1' +
                '&limit=25' +
                `&filter= [{"name":"productConfigViewId","value":"${targetViewId}","type":"number"}]`;
            JSAjaxRequest(targetUrl, 'GET', true, false, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        var navigateId = responseText.data.content[0]?._id;
                        me.targetNavigateConfig = responseText.data.content[0];
                        rightPanel.columnManager.getColumns()[0].setText('当前产品导航配置');
                        if (navigateId) {
                            rightPanel.store.getProxy().url = adminPath + 'api/navigationConfigDtos/v4/' + navigateId + '/navigations/{id}/tree';
                            rightPanel.setRootNode({
                                id: 0,
                                name: 'root'
                            });
                            rightPanel.columnManager.getColumns()[0].setText('当前产品导航配置-<font color="red">V4</font>')
                            rightPanel.expandAll();
                            setLeftV4();
                        } else {
                            setRightV3();
                        }
                    }
                }
            });
        };
        var setRightV3 = function () {
            var targetUrl = adminPath + 'api/navigationConfigDtos/v3' + '' +
                '?page=1' +
                '&limit=25' +
                `&filter= [{"name":"productConfigViewId","value":"${targetViewId}","type":"number"}]`;
            JSAjaxRequest(targetUrl, 'GET', true, false, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        var navigateId = responseText.data.content[0]?._id;
                        me.targetNavigateConfig = responseText.data.content[0];
                        rightPanel.columnManager.getColumns()[0].setText('当前产品导航配置');
                        if (navigateId) {
                            rightPanel.store.getProxy().url = adminPath + 'api/navigationConfigDtos/v3/' + navigateId + '/navigations/{id}/tree';
                            rightPanel.setRootNode({
                                id: 0,
                                name: 'root'
                            });
                            rightPanel.columnManager.getColumns()[0].setText('当前产品导航配置-<font color="red">V3</font>')
                            rightPanel.expandAll();
                            setLeftV3();
                        } else {
                            rightPanel.columnManager.getColumns()[0].setText('当前产品导航配置-<font color="red">V3</font>')
                        }
                    }
                }
            });
        };
        var setLeftV4 = function () {
            var sourceUrl = adminPath + 'api/navigationConfigDtos/v4' + '' +
                '?page=1' +
                '&limit=25' +
                `&filter= [{"name":"productConfigViewId","value":"${sourceViewId}","type":"number"}]`;
            JSAjaxRequest(sourceUrl, 'GET', true, false, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        leftPanel.columnManager.getColumns()[0].setText('子产品导航配置');
                        me.sourceNavigateConfig = responseText.data.content[0];
                        var navigateId = responseText.data.content[0]?._id;
                        if (navigateId) {
                            leftPanel.store.getProxy().url = adminPath + 'api/navigationConfigDtos/v4/' + navigateId + '/navigations/{id}/tree';
                            leftPanel.setRootNode({
                                id: 0,
                                name: 'root'
                            });
                            leftPanel.columnManager.getColumns()[0].setText('子产品导航配置-<font color="red">V4</font>');
                            leftPanel.expandAll();

                        }
                    }
                }
            });
        };

        var setLeftV3 = function () {
            var sourceUrl = adminPath + 'api/navigationConfigDtos/v3' + '' +
                '?page=1' +
                '&limit=25' +
                `&filter= [{"name":"productConfigViewId","value":"${sourceViewId}","type":"number"}]`;
            JSAjaxRequest(sourceUrl, 'GET', true, false, false, function (require, success, response) {
                if (success) {
                    var responseText = Ext.JSON.decode(response.responseText);
                    if (responseText.success) {
                        me.sourceNavigateConfig = responseText.data.content[0];
                        var navigateId = responseText.data.content[0]?._id;
                        leftPanel.columnManager.getColumns()[0].setText('子产品导航配置');
                        if (navigateId) {
                            leftPanel.store.getProxy().url = adminPath + 'api/navigationConfigDtos/v3/' + navigateId + '/navigations/{id}/tree';
                            leftPanel.setRootNode({
                                id: 0,
                                name: 'root'
                            });
                            leftPanel.columnManager.getColumns()[0].setText('子产品导航配置-<font color="red">V3</font>')
                            leftPanel.expandAll();
                        }
                    }
                }
            });
        };

        setRightV4();
    }
})