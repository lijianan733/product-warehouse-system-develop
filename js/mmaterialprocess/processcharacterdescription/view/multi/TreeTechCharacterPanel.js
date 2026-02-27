/**
 * Created by nan on 2021/7/21
 * 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode'
 * com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode
 * com.qpp.qris.eds.domain.dbom.serialnode.SingleNode
 */
Ext.Loader.syncRequire([])
Ext.define('CGP.mmaterialprocess.processcharacterdescription.view.multi.TreeTechCharacterPanel', {
    extend: 'Ext.tree.Panel',
    alias: 'widget.treetechcharacterpanel',
    store: Ext.create('Ext.data.TreeStore', {
        fields: [
            {
                name: 'id', type: 'string', convert: function (value) {
                    if (Ext.isEmpty(value)) {
                        return JSGetUUID();
                    } else {
                        return value;
                    }

                }
            }, 'description', 'clazz', 'seq', {
                name: 'orderRelationship',
                type: 'string'
            }, {
                name: 'processDescription',
                type: 'object'
            },
            {
                name: 'icon',
                type: 'string',
                convert: function (value, record) {
                    var icon = '';
                    var clazz = record.raw.clazz;
                    if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode') {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/ux/array.gif';

                    } else if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode') {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/ux/object.gif';
                    } else {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/ux/node.png';
                    }
                    return icon;
                }
            }
        ],
        root: {
            clazz: "com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode",
            expanded: true,
            children: []
        }
    }),
    autoScroll: true,
    selectChildren: false,
    canSelectFolders: true,
    multiselect: false,
    rootVisible: false,
    allowDeselect: true,
    viewConfig: {
        enableTextSelection: true,
        plugins: {
            ptype: 'treeviewdragdrop',
        },
        listeners: {
            beforedrop: function (node, data, overModel, dropPosition, dropHandlers) {
                var treeView = this;
                dropHandlers.wait = true;
                var dropNode = overModel;//放下时目标节点
                var clazz = dropNode.get('clazz');
                if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.SingleNode' && dropPosition == 'append') {
                    return false;
                } else {
                    Ext.MessageBox.confirm(i18n.getKey('prompt'), '是否确定移动?', function (btn) {
                        if (btn === 'yes') {
                            dropHandlers.processDrop();
                            treeView.refresh();
                        } else {
                            dropHandlers.cancelDrop();
                        }
                    });
                }
            },
            //注释掉移动节点后把选中状态取消的逻辑
            afterrender: function () {
                //这个方法是来判断是否启动拖拽，return true就是开始启动
                this.plugins[0].dragZone.onBeforeDrag = function (args, event) {
                    //这东西只要有点击，就执行是否开始拖拽，无解
                }
                //原生的树在拖拽放下节点后将会把所有的选中清空，现在不需清空
                this.plugins[0].dropZone.handleNodeDrop = function (data, targetNode, position) {
                    var me = this,
                        targetView = me.view,
                        parentNode = targetNode ? targetNode.parentNode : targetView.panel.getRootNode(),
                        Model = targetView.getStore().treeStore.model,
                        records, i, len, record,
                        insertionMethod, argList,
                        needTargetExpand,
                        transferData;
                    if (data.copy) {
                        records = data.records;
                        data.records = [];
                        for (i = 0, len = records.length; i < len; i++) {
                            record = records[i];
                            if (record.isNode) {
                                data.records.push(record.copy(undefined, true));
                            } else {

                                data.records.push(new Model(record.data, record.getId()));
                            }
                        }
                    }
                    me.cancelExpand();
                    if (position == 'before') {
                        insertionMethod = parentNode.insertBefore;
                        argList = [null, targetNode];
                        targetNode = parentNode;
                    } else if (position == 'after') {
                        if (targetNode.nextSibling) {
                            insertionMethod = parentNode.insertBefore;
                            argList = [null, targetNode.nextSibling];
                        } else {
                            insertionMethod = parentNode.appendChild;
                            argList = [null];
                        }
                        targetNode = parentNode;
                    } else {
                        if (!(targetNode.isExpanded() || targetNode.isLoading())) {
                            needTargetExpand = true;
                        }
                        insertionMethod = targetNode.appendChild;
                        argList = [null];
                    }
                    transferData = function () {
                        var color,
                            n;
                        Ext.suspendLayouts();

                        /*
                                    targetView.getSelectionModel().clearSelections();
                        */
                        for (i = 0, len = data.records.length; i < len; i++) {
                            record = data.records[i];
                            if (!record.isNode) {
                                if (record.isModel) {
                                    record = new Model(record.data, record.getId());
                                } else {
                                    record = new Model(record);
                                }
                                data.records[i] = record;
                            }
                            argList[0] = record;
                            insertionMethod.apply(targetNode, argList);
                        }
                        if (me.sortOnDrop) {
                            targetNode.sort(targetNode.getOwnerTree().store.generateComparator());
                        }
                        Ext.resumeLayouts(true);
                        if (Ext.enableFx && me.dropHighlight) {
                            color = me.dropHighlightColor;

                            for (i = 0; i < len; i++) {
                                n = targetView.getNode(data.records[i]);
                                if (n) {
                                    Ext.fly(n).highlight(color);
                                }
                            }
                        }
                    };
                    if (needTargetExpand) {
                        targetNode.expand(false, transferData);
                    } else if (targetNode.isLoading()) {
                        targetNode.on({
                            expand: transferData,
                            delay: 1,
                            single: true
                        });
                    } else {
                        transferData();
                    }
                }
            }
        }
    },
    listeners: {
        selectionchange: function (selectModel, selected, rowIndex) {
            var me = this;
            me.controlActionBtn(selected);
        },
        /**
         * 呼出鼠标右键菜单操作
         * @param node
         * @param record
         * @param item
         * @param index
         * @param e
         * @param eOpts
         */
        itemcontextmenu: function (node, record, item, index, e, eOpts) {
            e.stopEvent();
            var treePanel = this;
            var clazz = record.get('clazz');
            var nodemenu = new Ext.menu.Menu({
                items: [
                    {
                        text: "添加集合节点",
                        hidden: !(clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode' || clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode'),
                        handler: function () {
                            treePanel.addNodeSet('com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode');
                        }
                    },
                    {

                        text: "添加工序特征节点",
                        hidden: !(clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode' || clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode'),
                        handler: function () {
                            treePanel.addSingleNode();

                        }
                    },
                    {
                        text: "删除结点",
                        cls: 'x-btn-text-icon',
                        handler: function () {
                            treePanel.deleteNode(record);
                        }
                    }
                ]
            });
            nodemenu.showAt(e.getPoint());//menu的showAt
        },
    },
    tbar: [
        {
            xtype: 'button',
            text: i18n.getKey('expandAll'),
            iconCls: 'icon_expandAll',
            count: 0,
            handler: function (btn) {
                var treePanel = btn.ownerCt.ownerCt;
                if (btn.count % 2 == 0) {
                    treePanel.expandAll();
                    btn.setText(i18n.getKey('collapseAll'));
                    btn.setIconCls('icon_collapseAll');

                } else {
                    treePanel.collapseAll();
                    btn.ownerCt.getComponent('expandNext').count = 0;
                    btn.setText(i18n.getKey('expandAll'));
                    btn.setIconCls('icon_expandAll');
                }
                btn.count++;
            }
        },
        {
            xtype: 'button',
            text: i18n.getKey('刷新序号'),
            iconCls: 'icon_refresh',
            itemId: 'refreshBtn',
            count: 0,
            handler: function (btn) {
                var treePanel = btn.ownerCt.ownerCt;
                treePanel.getView().refresh();
            }
        },
        {
            xtype: 'button',
            text: i18n.getKey('添加集合节点'),
            iconCls: 'icon_add',
            itemId: 'addOrderNodeBtn',
            count: 0,
            handler: function (btn) {
                var treePanel = btn.ownerCt.ownerCt;
                treePanel.addNodeSet('com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode');
            }
        },
        {
            xtype: 'button',
            text: i18n.getKey('添加工序特征节点'),
            iconCls: 'icon_add',
            itemId: 'addSingleNodeBtn',
            disabled: true,
            handler: function (btn) {
                var treePanel = btn.ownerCt.ownerCt;
                treePanel.addSingleNode();
            }
        },
        {
            xtype: 'button',
            text: i18n.getKey('删除节点'),
            iconCls: 'icon_delete',
            itemId: 'deleteBtn',
            disabled: true,
            handler: function (btn) {
                var treePanel = btn.ownerCt.ownerCt;
                var selections = treePanel.getSelectionModel().getSelection();
                if (selections.length > 0) {
                    treePanel.deleteNode(selections[0]);
                }
            }
        }
    ],
    columns: [
        {
            xtype: 'actioncolumn',
            width: 50,
            items: [
                {
                    iconCls: 'icon_edit icon_margin',  // Use a URL in the icon config
                    tooltip: 'Edit',
                    handler: function (grid, rowIndex, colIndex, a, b, record) {
                        var treePanel = grid.ownerCt;
                        var clazz = record.get('clazz');
                        if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.SingleNode') {
                            treePanel.addSingleNode(record);
                        } else {
                            treePanel.addNodeSet(clazz, record);
                        }

                    }
                },
                {
                    iconCls: 'icon_remove icon_margin',
                    tooltip: 'Delete',
                    handler: function (view, rowIndex, colIndex, a, b, record) {
                        view.ownerCt.deleteNode(record);
                    }
                }
            ]
        },
        {
            xtype: 'treecolumn',
            text: i18n.getKey('description'),
            flex: 1,
            dataIndex: 'description',
            renderer: function (value, metadata, record) {
                var clazz = record.get('clazz');
                var str = value;
                if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.SingleNode') {
                    var processDescription = record.raw.processDescription;
                    str = processDescription.description + '(' + processDescription.idReference + ')';
                } else {
                }
                return str;
            }
        },
        {
            text: i18n.getKey('位置'),
            dataIndex: 'seq',
            xtype: 'treecolumn',
            flex: 1,
            iconCls: null,
            expanderCls: null,
            renderer: function (value, metadata, record) {
                var order;
                var str;
                order = record.parentNode.indexOf(record);
                if (record.parentNode && record.parentNode.raw.clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode') {
                    var type = record.get('orderRelationship');
                    str = type == 'RELATIVE_PREVIOUS' ? '<font color="red">相对位置' + '(' + order + ')' + '</font>' : '<font color="green">绝对位置' + '(' + order + ')' + '</font>';
                } else {
                    str = '无'
                }
                return str;
            }
        },
        {
            text: i18n.getKey('type'),
            width: 100,
            dataIndex: 'clazz',
            renderer: function (value, metadata, record) {
                var clazz = record.get('clazz');
                var str;
                if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode') {
                    str = '有序集合';
                } else if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode') {
                    str = '无序集合';
                } else if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.SingleNode') {
                    str = '工序描述';
                }
                return str;
            }
        }
    ],
    rawData: null,
    isValid: function () {
        return true;
    },
    /**
     * 清除数据中的null值键值对
     * isClearNullString是否清楚’‘字符
     * excludeKeys 排除，不作处理的字段
     */
    setValue: function (data) {
        var me = this;
        var treeData = null;
        for (var i = 0; i < data.characters.length; i++) {
            if (data.characters[i].clazz == 'com.qpp.qris.eds.domain.dbom.characters.CollectiveProcessSerialCharacter') {
                treeData = data.characters[i];
            }
        }
        me.rawData = Ext.clone(treeData);
        if (treeData) {
            var treeNode = treeData.root;
            //转换数据结
            JSReplaceKeyName(treeNode, 'items', 'children');
            //如果是container类型，必须有items
            //去除多余的层
            var builderItem = function (node) {
                if (node.children) {
                    for (var i = 0; i < node.children.length; i++) {
                        var item = node.children[i];
                        if (node.clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode') {
                            var itemData = builderItem(item.item);
                            delete item.item;
                            node.children[i] = Ext.Object.merge(item, itemData);
                        } else if (node.clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode') {
                            var itemData = builderItem(item.item);
                            node.children[i] = itemData;
                        } else if (node.clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.SingleNode') {
                            var itemData = item.item;
                            node.children[i] = itemData;
                        }
                    }
                }
                return node;
            }
            treeNode = builderItem(treeNode);
            console.log(treeNode);
            me.getRootNode().removeAll();
            me.getRootNode().appendChild(treeNode)
            me.expandAll();
        }
    },
    getValue: function () {
        var me = this;
        if (me.rendered == false) {
            return me.rawData
        } else {
            var rootNode = me.getRootNode();
            var data = {};
            if (rootNode) {//只有根
                data = JSTreeNodeToJsonTree(rootNode, {children: []});
                JSReplaceKeyName(data, 'children', 'items');
            } else {
                return null;
            }
            console.log(data);
            //改变层级结构在所有的OrderedSerialNode和UnorderedSerialNode下层节点都抽取出一层
            var builderItem = function (node) {
                if (node.items) {
                    for (var i = 0; i < node.items.length; i++) {
                        if (node.clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode') {
                            var orderRelationship = node.items[i].orderRelationship;
                            delete node.items[i].orderRelationship;
                            node.items[i] = {
                                seq: i,
                                orderRelationship: orderRelationship,
                                item: builderItem(node.items[i])
                            }
                        } else if (node.clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode') {
                            node.items[i] = {
                                item: builderItem(node.items[i])
                            }
                        } else if (node.clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.SingleNode') {
                            node.items[i] = {
                                item: node.items[i]
                            }
                        }
                    }
                }
                return node;
            }
            if (data.items) {
                data = builderItem(data.items[0]);
                var result = {
                    "clazz": "com.qpp.qris.eds.domain.dbom.characters.CollectiveProcessSerialCharacter",
                    "root": data
                }
                return result;
            } else {
                return null;
            }
        }
    },
    getName: function () {
        return 'treeData'
    },
    getFieldLabel: function () {
        return 'treeData'
    },
    /**
     *添加数据集合节点
     */
    addNodeSet: function (clazz, record) {
        var treePanel = this;
        var rootNode = treePanel.getRootNode();
        var selections = treePanel.getSelectionModel().getSelection();
        var newNode = null;
        var selectedNode = selections[0];
        if (Ext.isEmpty(selectedNode) && rootNode.childNodes.length > 0 && Ext.isEmpty(record)) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请选先择一节点'));
        } else {
            var showOrder;
            if (record) {
                showOrder = (record.parentNode.get('clazz') == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode');
            } else if (selectedNode) {
                showOrder = (selectedNode.get('clazz') == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode');
            } else {
                showOrder = false;
            }
            var win = Ext.create('Ext.window.Window', {
                modal: true,
                items: [
                    {
                        xtype: 'errorstrickform',
                        defaults: {
                            width: 350,
                            margin: '5 25 10 25',
                            allowBlank: false,
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('description'),
                                itemId: 'description',
                                name: 'description'
                            },
                            {
                                xtype: 'combo',
                                fieldLabel: i18n.getKey('type'),
                                itemId: 'clazz',
                                name: 'clazz',
                                valueField: 'value',
                                displayField: 'display',
                                editable: false,
                                store: {
                                    xtype: 'store',
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode',
                                            display: i18n.getKey('有序集合')
                                        },
                                        {
                                            value: 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode',
                                            display: i18n.getKey('无序集合')
                                        },
                                    ]
                                },

                            },
                            {
                                xtype: 'combo',
                                fieldLabel: i18n.getKey('位置关系'),
                                itemId: 'orderRelationship',
                                name: 'orderRelationship',
                                valueField: 'value',
                                displayField: 'display',
                                disabled: !showOrder,
                                hidden: !showOrder,
                                editable: false,
                                tipInfo: '相对顺序:相对于上一个节点,该节点只要排在之后即可<br>' +
                                    '绝对顺序:相对于上一个节点,该节点必须在上一个节点之后<br>',
                                store: {
                                    xtype: 'store',
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'RELATIVE_PREVIOUS',
                                            display: i18n.getKey('相对顺序')
                                        },
                                        {
                                            value: 'ABSOLUTE_PREVIOUS',
                                            display: i18n.getKey('绝对顺序')
                                        },
                                    ]
                                },
                            }
                        ],
                        bbar: [
                            '->',
                            {
                                text: i18n.getKey('confirm'),
                                itemId: 'okBtn',
                                iconCls: 'icon_agree',
                                width: 80,
                                handler: function (btn) {
                                    var form = btn.ownerCt.ownerCt;
                                    var win = form.ownerCt;
                                    if (form.isValid()) {
                                        var data = form.getValue();
                                        if (record) {
                                            for (var i in data) {
                                                record.raw[i] = data[i];
                                                record.set(i, data[i]);
                                            }
                                        } else {
                                            if (selections.length > 0) {
                                                newNode = selectedNode.appendChild(data);
                                                selections[0].expand()
                                            } else {
                                                newNode = rootNode.appendChild(data);
                                                rootNode.expand();
                                                treePanel.getSelectionModel().select(newNode);
                                            }
                                        }
                                        win.close();
                                    }
                                }
                            }, {
                                text: i18n.getKey('cancel'),
                                iconCls: 'icon_cancel',
                                width: 80,
                                handler: function (btn) {
                                    var win = btn.ownerCt.ownerCt.ownerCt;
                                    win.close();
                                }
                            }
                        ]
                    }],
                listeners: {
                    afterrender: function (win) {
                        if (record) {
                            win.setTitle(i18n.getKey('修改集合节点'));
                            win.items.items[0].setValue(record.raw);
                        } else {
                            win.setTitle(i18n.getKey('新建集合节点'));
                            win.items.items[0].setValue({clazz: clazz});
                        }
                    }
                }
            });
            win.show();
        }

    },
    /**
     * 控制那些按钮可以使用
     * @param selectedNodes
     */
    controlActionBtn: function (selectedNodes) {
        var treePanel = this;
        var rootNode = treePanel.getRootNode();
        var toolbar = treePanel.getDockedItems('toolbar[dock="top"]')[0];
        var deleteBtn = toolbar.getComponent('deleteBtn');
        var addOrderNodeBtn = toolbar.getComponent('addOrderNodeBtn');
        var addSingleNodeBtn = toolbar.getComponent('addSingleNodeBtn');
        if (selectedNodes.length == 0) {
            if (rootNode.childNodes.length == 0) {
                addOrderNodeBtn.setDisabled(false);
                addSingleNodeBtn.setDisabled(true);
                deleteBtn.setDisabled(true);
            } else {
                addOrderNodeBtn.setDisabled(true);
                addSingleNodeBtn.setDisabled(true);
                deleteBtn.setDisabled(true);
            }
        } else {
            var selectNode = selectedNodes[0];
            var clazz = selectNode.get('clazz');
            if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode') {
                deleteBtn.setDisabled(false);
                addOrderNodeBtn.setDisabled(false);
                addSingleNodeBtn.setDisabled(false);
            } else if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.UnorderedSerialNode') {
                deleteBtn.setDisabled(false);
                addOrderNodeBtn.setDisabled(false);
                addSingleNodeBtn.setDisabled(false);
            } else if (clazz == 'com.qpp.qris.eds.domain.dbom.serialnode.SingleNode') {
                deleteBtn.setDisabled(false);
                addOrderNodeBtn.setDisabled(true);
                addSingleNodeBtn.setDisabled(true);
            }

        }
    },
    /**
     * 添加工序特征节点
     */
    addSingleNode: function (record) {
        var treePanel = this;
        var processCharacterStore = treePanel.processCharacterStore;
        var selections = treePanel.getSelectionModel().getSelection();
        if (selections.length == 0 && Ext.isEmpty('record')) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请选先择一节点'));
        } else {
            var selectedNode = selections[0];
            var showOrder;
            if (record) {
                showOrder = (record.parentNode.get('clazz') == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode');
            } else if (selectedNode) {
                showOrder = (selectedNode.get('clazz') == 'com.qpp.qris.eds.domain.dbom.serialnode.OrderedSerialNode');
            } else {
                showOrder = false;
            }
            var win = Ext.create('Ext.window.Window', {
                title: i18n.getKey('选择工序特征'),
                modal: true,
                items: [
                    {
                        xtype: 'errorstrickform',
                        defaults: {
                            width: 450,
                            margin: '5 25 10 25',
                            allowBlank: false,
                        }, items: [
                            {
                                name: 'processDescription',
                                xtype: 'gridcombo',
                                itemId: 'processDescription',
                                fieldLabel: i18n.getKey('工序特征'),
                                multiSelect: record ? false : true,
                                width: 450,
                                store: processCharacterStore,
                                queryMode: 'remote',
                                editable: false,
                                allowBlank: false,
                                matchFieldWidth: false,
                                pickerAlign: 'bl',
                                displayField: 'idReference',
                                valueField: 'idReference',
                                margin: '10 25 10 25',
                                filterCfg: {
                                    height: 80,
                                    layout: {
                                        type: 'column',
                                        columns: 2
                                    },
                                    defaults: {
                                        width: 250,
                                    },
                                    items: [{
                                        name: '_id',
                                        xtype: 'textfield',
                                        hideTrigger: true,
                                        isLike: false,
                                        allowDecimals: false,
                                        fieldLabel: i18n.getKey('id'),
                                        itemId: '_id'
                                    }, {
                                        name: 'description',
                                        xtype: 'textfield',
                                        isLike: false,
                                        fieldLabel: i18n.getKey('description'),
                                        itemId: 'description'
                                    }, {
                                        name: 'clazz',
                                        xtype: 'textfield',
                                        isLike: false,
                                        hidden: true,
                                        value: 'com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription',
                                        fieldLabel: i18n.getKey('type'),
                                        itemId: 'clazz',
                                    }]
                                },
                                gridCfg: {
                                    height: 400,
                                    width: 550,
                                    selType: record ? 'rowmodel' : 'checkboxmodel',
                                    columns: [
                                        {
                                            text: i18n.getKey('id'),
                                            width: 150,
                                            dataIndex: 'idReference',
                                            sortable: false
                                        },
                                        {
                                            text: i18n.getKey('description'),
                                            flex: 1,
                                            dataIndex: 'description',
                                            sortable: false
                                        },
                                    ],
                                    bbar: Ext.create('Ext.PagingToolbar', {
                                        store: processCharacterStore,
                                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                        emptyMsg: i18n.getKey('noData')
                                    })
                                }
                            },
                            {
                                xtype: 'combo',
                                fieldLabel: i18n.getKey('位置关系'),
                                itemId: 'orderRelationship',
                                name: 'orderRelationship',
                                valueField: 'value',
                                displayField: 'display',
                                disabled: !showOrder,
                                hidden: !showOrder,
                                editable: false,
                                tipInfo: '相对顺序:相对于上一个节点,该节点只要排在之后即可<br>' +
                                    '绝对顺序:相对于上一个节点,该节点必须在上一个节点之后<br>',
                                store: {
                                    xtype: 'store',
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'RELATIVE_PREVIOUS',
                                            display: i18n.getKey('相对顺序')
                                        },
                                        {
                                            value: 'ABSOLUTE_PREVIOUS',
                                            display: i18n.getKey('绝对顺序')
                                        },
                                    ]
                                },
                            }
                        ]
                    }
                ],
                bbar: [
                    '->', {
                        text: i18n.getKey('ok'),
                        itemId: 'okBtn',
                        iconCls: 'icon_agree',
                        width: 80,
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            var form = win.items.items[0];
                            if (form.isValid()) {
                                var arr = form.getComponent('processDescription').getArrayValue();
                                var orderRelationship = form.getComponent('orderRelationship').getValue();
                                if (record) {
                                    record.raw['orderRelationship'] = orderRelationship;
                                    record.raw['processDescription'] = arr;
                                    record.set('orderRelationship', orderRelationship);
                                    record.set('processDescription', arr);
                                } else if (selections.length > 0) {
                                    for (var i = 0; i < arr.length; i++) {
                                        selectedNode.appendChild({
                                            processDescription: {
                                                idReference: arr[i]._id,
                                                description: arr[i].description,
                                                clazz: "com.qpp.qris.eds.domain.dbom.process.SingleProcessDescription"
                                            },
                                            clazz: "com.qpp.qris.eds.domain.dbom.serialnode.SingleNode",
                                            orderRelationship: orderRelationship
                                        })
                                    }
                                    selectedNode.expand();
                                }
                                win.close();
                            }
                        }
                    }, {
                        text: i18n.getKey('cancel'),
                        iconCls: 'icon_cancel',
                        width: 80,
                        handler: function (btn) {
                            var win = btn.ownerCt.ownerCt;
                            win.close()
                        }
                    }
                ],
                listeners: {
                    afterrender: function () {
                        var win = this;
                        var form = win.items.items[0];
                        if (record) {
                            form.setValue(record.raw);
                        }
                    }
                }
            });
            win.show();
        }
    },
    deleteNode: function (node) {
        var treePanel = this;
        var selectedNode = node;
        var parentNode = selectedNode.parentNode;
        Ext.Msg.confirm('提示', '确定删除？', callback);

        function callback(id) {
            if (id === 'yes') {
                if (selectedNode.parentNode.isRoot()) {
                    treePanel.getSelectionModel().deselectAll();
                    selectedNode.parentNode.removeAll();
                    treePanel.controlActionBtn([]);
                } else {
                    parentNode.removeChild(selectedNode);
                }
            }
        }
    },
    initComponent: function () {
        var me = this;
        me.processCharacterStore = Ext.create('CGP.mmaterialprocess.processcharacterdescription.store.ProcessCharacterDescriptionStore', {
            model: null,
            fields: [
                {
                    name: '_id',
                    type: 'string'
                },
                {
                    name: 'idReference',
                    type: 'string',
                    convert: function (value, record) {
                        return record.get('_id');
                    }
                },
                {
                    name: 'description',
                    type: 'string'
                },
                {
                    name: 'clazz',
                    type: 'string',
                },
            ]
        });
        me.callParent();
    }
})