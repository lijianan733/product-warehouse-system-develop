/**
 * Created by nan on 2019/3/28.
 * 节点有3中类型object,map,array
 * 注意
 store: Ext.create('Ext.data.TreeStore', {
                autoLoad: true,
                autoSync: true,
                fields: [
                    'text', 'value', 'type', 'id','valueType'//必须包含以上字段
                ],
                root: {
                    expanded: true,
                    children: initData.children
                }
            }),



 */
Ext.define('Ext.ux.tree.JsonTreePanel', {
    extend: 'Ext.tree.Panel',
    alias: 'widget.jsontreepanel',
    rootVisible: false,
    store: null,
    useArrows: true,
    layout: 'fit',
    canAddNode: true,
    lines: false,
    editable: false,//列中数据是否可以编辑
    viewConfig: {
        enableTextSelection: true,
        stripeRows: true
    },
    readOnly: false,
    showValue: true,//是否显示值列
    extraBtn: null,//[{index:int,config：{}}]新的自定义的按钮配置
    importBtnConfig: null,
    keyColumnConfig: null,//key列的配置
    valueColumnConfig: null,//value列的配置
    isHideActionColumn: true,
    initData: null,//初始化的数据
    autoGenerateNewId: true,//是否自动新建一个新的_id在复制新的节点出来时
    idKeyName: '_id',//唯一标识的key名
    optionalKey: null,//添加节点时，可选的节点名
    searchData: function (view, searchField) {
        var treePanel = view.up('[xtype=jsontreepanel]');
        var mask = new Ext.LoadMask(treePanel, {
            msg: "查找中..."
        });
        var research = view.getValue().trim();
        if (research) {
            mask.show();
            var store = treePanel.store;
            var rootRecord = store.getRootNode();
            var selectRecordArray = [];
            var selectMode = treePanel.getSelectionModel();
            var count = 0;
            rootRecord.cascadeBy(function (node) {
                if (node.get(searchField).toString().match(research)) {//模糊查找出所有匹配项
                    count++;
                    selectRecordArray.push((node));
                    treePanel.expandPath(node.getPath());
                }
            });
            mask.hide();
            if (count == 0) {
                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('查无匹配项'));
            }
            selectMode.select(selectRecordArray);
        }
    },
    getValue: function () {
        var me = this;
        var data = JSTreeNodeToJson(me.getRootNode());
        if (data) {
            return data;
        } else {
            return null;
        }
    },
    setValue: function (data) {
        var me = this;
        var rawDateFormTreeValue = JSJsonToTree(data)
        var rootNode = me.getRootNode();
        rootNode.removeAll();
        var data = rawDateFormTreeValue.children;
        if (data.length > 0) {
            //暂时好像不需要处理
            if (me.rendered) {
                rootNode.appendChild(data);
            } else {
                rootNode.appendChild(data);
            }
        } else {
            rootNode.removeAll();
        }

    },
    showRightClickMenu: function (treeView, record, item, index, e, eOpts) {
        var treePanel = treeView.ownerCt;
        if (treePanel.readOnly == false) {
            e.stopEvent();
            var isRoot = record.isRoot();
            var isMapValue = record.get('type') == 'map';
            var isArrayNode = record.get('type') == 'array';
            var nodemenu = new Ext.menu.Menu({
                items: [
                    {
                        text: "添加数组结点",
                        hidden: isMapValue,
                        handler: function () {
                            if (isArrayNode) {
                                //父节点为数组节点
                                var newNode = record.appendChild({
                                    text: record.childNodes.length,
                                    leaf: false,
                                    children: [],
                                    type: 'array',//普通键值对节点
                                    depth: record.getDepth() + 1,
                                    partnerId: record.getId(),
                                    id: JSGetUUID(),
                                    icon: path + 'ClientLibs/extjs/resources/themes/images/ux/array.gif'
                                });
                                record.expand();
                                treePanel.getSelectionModel().select(newNode);
                            } else {
                                Ext.create('addNodeWindow', {
                                    title: '添加数组结点',
                                    record: record,
                                    okHandler: function (view) {
                                        var me = view.ownerCt.ownerCt.ownerCt;
                                        var value = view.ownerCt.ownerCt.getComponent('value').getValue();
                                        var isLeaf = false;
                                        if (!value) {
                                            return
                                        }
                                        var record = me.record;
                                        var newNode = record.appendChild({
                                            text: value,
                                            leaf: isLeaf,
                                            children: [],
                                            type: 'array',
                                            depth: record.getDepth() + 1,
                                            partnerId: record.getId(),
                                            value: '',
                                            id: JSGetUUID(),
                                            icon: path + 'ClientLibs/extjs/resources/themes/images/ux/array.gif'
                                        });
                                        record.expand();
                                        treePanel.getSelectionModel().select(newNode);
                                        view.ownerCt.ownerCt.ownerCt.close();
                                    }
                                }).show();
                            }
                        }
                    },
                    {
                        text: "添加对象结点",
                        hidden: isMapValue,
                        handler: function () {
                            if (isArrayNode) {
                                //父节点为数组节点
                                var newNode = record.appendChild({
                                    text: record.childNodes.length,
                                    leaf: true,
                                    children: [],
                                    type: 'object',//普通键值对节点
                                    depth: record.getDepth() + 1,
                                    partnerId: record.getId(),
                                    id: JSGetUUID(),
                                    icon: path + 'ClientLibs/extjs/resources/themes/images/ux/object.gif'
                                });
                                record.expand();
                                treePanel.getSelectionModel().select(newNode);
                            } else {
                                Ext.create('addNodeWindow', {
                                    title: '请输入新节点名称',
                                    record: record,
                                    okHandler: function (view) {
                                        var me = view.ownerCt.ownerCt.ownerCt;
                                        var value = view.ownerCt.ownerCt.getComponent('value').getValue();
                                        var isLeaf = false;
                                        if (!value) {
                                            return
                                        }
                                        var record = me.record;
                                        var newNode = record.appendChild({
                                            text: value,
                                            leaf: isLeaf,
                                            children: [],
                                            type: 'object',
                                            depth: record.getDepth() + 1,
                                            partnerId: record.getId(),
                                            id: JSGetUUID(),
                                            value: '',
                                            icon: path + 'ClientLibs/extjs/resources/themes/images/ux/object.gif'
                                        });
                                        record.expand();
                                        treePanel.getSelectionModel().select(newNode);
                                        view.ownerCt.ownerCt.ownerCt.close();
                                    }
                                }).show()
                            }
                        }
                    },
                    {
                        text: "添加普通结点",
                        hidden: isMapValue,
                        handler: function () {
                            if (isArrayNode) {
                                Ext.create('rootAddNodeWindow', {
                                    title: '请输入新节点名称',
                                    record: record,
                                    text: record.childNodes.length + '',
                                    treePanel: treePanel,
                                    type: 'map'
                                }).show()
                            } else {
                                Ext.create('rootAddNodeWindow', {
                                    title: '请输入新节点名称',
                                    record: record,
                                    treePanel: treePanel,
                                    type: 'map'
                                }).show()
                            }
                        }
                    },
                    {
                        text: "复制该节点",
                        hidden: isRoot,
                        handler: function () {
                            //父节点为数组节点
                            treePanel.setLoading(true);
                            setTimeout(function () {
                                var partnerNode = record.parentNode;
                                var setIdValue = function (data) {
                                    var controller = this;
                                    for (var i in data) {
                                        if (Object.prototype.toString.call(data[i]) === '[object Array]') {//数组
                                            for (var j = 0; j < data[i].length; j++) {
                                                //数组,//对象
                                                if ((typeof (data[i][j]) === 'object')) {
                                                    setIdValue(data[i][j]);
                                                }
                                                //普通数据
                                            }
                                        } else if (Object.prototype.toString.call(data[i]) === '[object Object]') {
                                            controller.setIdValue(data[i]);
                                        } else {
                                            if (i == 'id') {
                                                data[i] = JSGetUUID();
                                            }
                                        }
                                    }
                                };
                                var generateNewId = function (idKeyName, data) {
                                    JSObjectEachItem(data, function (data, key) {
                                        if (data['text'] == idKeyName) {
                                            data['value'] = JSGetCommonKey();
                                        }
                                    });
                                };
                                var copyNode = Ext.Object.merge(record.raw, {
                                    children: function () {
                                        var node = JSTreeNodeToJsonTree(record, {
                                            children: []
                                        });
                                        setIdValue(node);
                                        return node.children
                                    }(),
                                    id: JSGetUUID()
                                });
                                if (partnerNode.get('type') == 'array') {
                                    copyNode.text = partnerNode.childNodes.length;
                                } else {
                                    var sameNameNodeCount = 0;//同名节点数量
                                    var text = copyNode.text.replace(/(\(\d+\))/, '');
                                    partnerNode.eachChild(function (item) {
                                        var regex = new RegExp('^' + text + '(\\(\\d\\))?$');
                                        if (regex.test(item.get('text'))) {
                                            sameNameNodeCount++;
                                        }
                                    });
                                    copyNode.text = copyNode.text.replace(/(\(\d+\))/, '');
                                    copyNode.text += '(' + sameNameNodeCount + ')';
                                }
                                //处理掉数据中_id的重复
                                if (treePanel.autoGenerateNewId) {
                                    generateNewId(treePanel.idKeyName, copyNode);
                                }
                                var newNode = partnerNode.appendChild(copyNode);
                                treePanel.getSelectionModel().select(newNode);
                                treePanel.setLoading(false);
                            }, 100)
                        }
                    },
                    {

                        text: "删除结点",
                        hidden: isRoot,
                        cls: 'x-btn-text-icon',
                        handler: function () {
                            Ext.MessageBox.confirm("提示", "是否确定删除？", function (e) {
                                if (e == "yes") {
                                    record.remove();
                                }
                            });
                        }
                    },
                    {
                        text: "复制节点路径",
                        hidden: isRoot,
                        handler: function () {
                            var arr = [];
                            record.bubble(function (node) {
                                if (node.isRoot()) {

                                } else {
                                    arr.push(node.get('text'));
                                }
                            });
                            arr = arr.reverse();
                            var path = '';
                            arr.map(function (item, index, arr) {
                                if (index == 0) {
                                    path += item;
                                } else {
                                    path += `["${item}"]`;
                                }
                            });
                            JSCopyText(path, true);
                        }
                    }
                ]
            });
            var menuCount = 0;
            for (var i = 0; i < nodemenu.items.items.length; i++) {
                if (!nodemenu.items.items[i].isHidden()) {
                    menuCount++;
                }
            }
            if (menuCount > 0) {
                nodemenu.showAt(e.getPoint());//menu的showAt，不要忘记
            }
        }
    },
    constructor: function () {
        var me = this;
        me.keyColumnConfig = {};//key列的配置
        me.valueColumnConfig = {};//value列的配置
        me.extraBtn = [];
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.selModel = Ext.create("Ext.selection.RowModel", {
            mode: "multi",
            allowDeselect: true,
            enableKeyNav: true
        });
        if (Ext.isEmpty(me.store)) {
            //没有传入store
            var initData;
            if (me.initData) {
                initData = JSJsonToTree(me.initData);
            }
            me.store = Ext.create('Ext.data.TreeStore', {
                autoLoad: true,
                autoSync: true,
                fields: [
                    'text', 'value', 'type', 'id', 'valueType'//必须包含以上字段
                ],
                root: {
                    expanded: true,
                    children: initData ? initData.children : []
                }
            });
        }
        Ext.define('addNodeWindow', {
            extend: 'Ext.window.Window',
            layout: 'fit',
            width: 250,
            modal: true,
            height: 120,
            defaultFocus: 'value',
            initComponent: function () {
                var me = this;
                me.items = [
                    {
                        xtype: 'form',
                        layout: {
                            type: 'vbox',
                            align: 'center',
                            pack: 'center',
                            padding: '10 10 10 10 '
                        },
                        listeners: {
                            'afterrender': function (form) {
                                var thisForm = form;
                                var window = thisForm.ownerCt;
                                this.keyNav = Ext.create('Ext.util.KeyNav', form.el, {
                                    enter: function () {
                                        var btn = thisForm.getDockedItems('toolbar[dock="bottom"]')[0].getComponent('confirm');
                                        window.okHandler(btn);
                                    }, scope: this
                                });
                            }
                        },
                        items: [
                            {
                                xtype: 'textfield',
                                itemId: 'value',
                                margin: " 1 1 1 1",
                                width: '100%',
                            }
                        ],
                        bbar: {
                            layout: {
                                type: 'hbox',
                                align: 'center',
                                pack: 'center'
                            },
                            items: [
                                {
                                    text: i18n.getKey('confirm'),
                                    width: 80,
                                    iconCls: 'icon_agree',
                                    itemId: 'confirm',
                                    handler: me.okHandler
                                },
                                {
                                    text: i18n.getKey('cancel'),
                                    width: 80,
                                    iconCls: 'icon_cancel',
                                    handler: function (view) {
                                        view.ownerCt.ownerCt.ownerCt.close();
                                    }
                                }
                            ]
                        }
                    }
                ]
                me.callParent(arguments);
            }
        });
        Ext.define('rootAddNodeWindow', {
            extend: 'Ext.window.Window',
            layout: 'fit',
            modal: true,
            record: null,//树的根节点
            defaultFocus: 'type',
            treePanel: null,
            type: null,//传入的节点类型
            text: null,//传入的key值
            value: null,
            valueType: null,
            editOrCreate: 'create',
            optionalKey: me.optionalKey,
            okHandler: function (btn) {
                var form = btn.ownerCt.ownerCt;
                var win = form.ownerCt;
                if (form.isValid()) {
                    var data = form.getValues();
                    var type = data.type;
                    var text = data.text;
                    var value = data.value;
                    var valueType = data.valueType;
                    var record = win.record;
                    var isLeaf = true;
                    var icon = null;
                    if (valueType && valueType == 'number') {
                        value = parseInt(value);
                    }
                    if (win.record) {
                        if (win.record.findChild('text', text)) {//只找一层子节点
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('该key值已经存在'));
                            return;
                        }
                    }
                    if (type == 'object') {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/ux/object.gif';
                        isLeaf = false;
                    } else if (type == 'array') {
                        icon = path + 'ClientLibs/extjs/resources/themes/images/ux/array.gif';
                        isLeaf = false;
                    }
                    var newNode = null;
                    if (win.editOrCreate == 'edit') {
                        for (var i in data) {
                            newNode = record.set(i, data[i]);
                        }
                    } else {
                        record.set('leaf', false);
                        newNode = record.appendChild({
                            text: text,
                            children: [],
                            type: type,
                            leaf: isLeaf,
                            depth: record.getDepth() + 1,
                            partnerId: record.getId(),
                            id: JSGetUUID(),
                            value: value,
                            icon: icon ? icon : null
                        });
                    }
                    record.expand();
                    if (newNode) {
                        win.treePanel.getSelectionModel().select(newNode);
                    }
                    win.close();
                }
            },
            initComponent: function () {
                var me = this;
                me.items = [
                    {
                        xtype: 'form',
                        width: 350,
                        layout: {
                            type: 'vbox',
                            align: 'center',
                            pack: 'center'
                        },
                        defaults: {
                            width: '100%',
                            labelWidth: 60,
                            padding: '10 25 0 25'
                        },
                        listeners: {
                            'afterrender': function (form) {
                                var thisForm = form;
                                var win = thisForm.ownerCt;
                                this.keyNav = Ext.create('Ext.util.KeyNav', form.el, {
                                    enter: function () {
                                        var btn = thisForm.getDockedItems('toolbar[dock="bottom"]')[0].getComponent('confirm');
                                        win.okHandler(btn);
                                    }, scope: this
                                });
                                if (win.type) {
                                    var type = thisForm.getComponent('type');
                                    type.setValue(win.type);
                                    type.hide();
                                    type.setReadOnly(true);
                                }
                                if (win.text) {
                                    var text = thisForm.getComponent('text');
                                    text.setValue(win.text);
                                    //数组节点不需要修改text
                                    if (win.record.parentNode.get('type') == 'array' && win.editOrCreate == 'edit') {//修改
                                        text.hide();
                                        text.setReadOnly(true);
                                    }
                                    if (win.record.get('type') == 'array' && win.editOrCreate == 'create') {//新建
                                        text.hide();
                                        text.setReadOnly(true);
                                    }
                                }
                                if (win.valueType) {
                                    var valueType = thisForm.getComponent('valueType');
                                    valueType.setValue(win.valueType);
                                }
                                if (win.value) {
                                    var stringValue = thisForm.getComponent('stringValue');
                                    var numberValue = thisForm.getComponent('numberValue');
                                    var booleanValue = thisForm.getComponent('booleanValue');
                                    if (win.valueType == 'string') {
                                        stringValue.setValue(win.value);
                                    } else if (win.valueType == 'number') {
                                        numberValue.setValue(win.value);
                                    } else if (win.valueType == 'boolean') {
                                        booleanValue.setValue(win.value);

                                    }
                                }

                            }
                        },
                        items: [
                            {
                                xtype: 'combo',
                                itemId: 'type',
                                allowBlank: false,
                                editable: false,
                                name: 'type',
                                fieldLabel: i18n.getKey('type'),
                                displayField: 'display',
                                valueField: 'value',
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'display', 'value'
                                    ],
                                    data: [{
                                        display: '数组结点',
                                        value: 'array'
                                    }, {
                                        display: '对象结点',
                                        value: 'object'
                                    }, {
                                        display: '普通节点',
                                        value: 'map'
                                    }]
                                }),
                                listeners: {
                                    'change': function (combo, newValue, oldValue) {
                                        var valueType = combo.ownerCt.getComponent('valueType');
                                        var stringValue = combo.ownerCt.getComponent('stringValue');
                                        if (newValue == 'map') {
                                            valueType.show();
                                            valueType.setDisabled(false);
                                            stringValue.show();
                                            stringValue.setDisabled(false);
                                        } else {
                                            valueType.hide();
                                            valueType.setDisabled(true);
                                            stringValue.hide();
                                            stringValue.setDisabled(true);
                                        }
                                    }
                                }
                            },
                            (
                                me.optionalKey ? {
                                    xtype: 'combo',
                                    itemId: 'text',
                                    name: 'text',
                                    allowBlank: false,
                                    valueField: 'value',
                                    displayField: 'display',
                                    fieldLabel: i18n.getKey('节点名称'),
                                    width: '100%',
                                    store: Ext.create('Ext.data.Store', {
                                        fields: ['value', 'display'],
                                        data: function () {
                                            var result = [];
                                            if (me.optionalKey) {
                                                for (var i = 0; i < me.optionalKey.length; i++) {
                                                    result.push({
                                                        value: me.optionalKey[i],
                                                        display: me.optionalKey[i]
                                                    })
                                                }
                                            }
                                            return result;
                                        }()
                                    })
                                } : {
                                    xtype: 'textfield',
                                    itemId: 'text',
                                    name: 'text',
                                    allowBlank: false,
                                    fieldLabel: i18n.getKey('节点名称'),
                                    width: '100%',
                                }),
                            {
                                xtype: 'combo',
                                itemId: 'valueType',
                                allowBlank: false,
                                hidden: true,
                                disabled: true,
                                name: 'valueType',
                                fieldLabel: i18n.getKey('值类型'),
                                width: '100%',
                                editable: false,
                                valueField: 'value',
                                displayField: 'display',
                                value: 'string',
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'value', 'display'
                                    ],
                                    data: [
                                        {
                                            value: 'string',
                                            display: 'string'
                                        }, {
                                            value: 'number',
                                            display: 'number'
                                        }, {
                                            value: 'boolean',
                                            display: 'boolean'
                                        }
                                    ]
                                }),
                                listeners: {
                                    'change': function (combo, newValue, oldValue) {
                                        var stringValue = combo.ownerCt.getComponent('stringValue');
                                        var numberValue = combo.ownerCt.getComponent('numberValue');
                                        var booleanValue = combo.ownerCt.getComponent('booleanValue');
                                        if (newValue == 'string') {
                                            stringValue.show();
                                            stringValue.setDisabled(false);
                                            numberValue.hide();
                                            numberValue.setDisabled(true);
                                            booleanValue.hide();
                                            booleanValue.setDisabled(true);
                                        } else if (newValue == 'number') {
                                            stringValue.hide();
                                            stringValue.setDisabled(true);
                                            numberValue.show();
                                            numberValue.setDisabled(false);
                                            booleanValue.hide();
                                            booleanValue.setDisabled(true);
                                        } else if (newValue == 'boolean') {
                                            stringValue.hide();
                                            stringValue.setDisabled(true);
                                            numberValue.hide();
                                            numberValue.setDisabled(true);
                                            booleanValue.show();
                                            booleanValue.setDisabled(false);
                                        }
                                    }
                                }
                            },
                            {
                                xtype: 'textfield',
                                itemId: 'stringValue',
                                allowBlank: false,
                                hidden: true,
                                disabled: true,
                                name: 'value',
                                fieldLabel: i18n.getKey('value'),
                                width: '100%',
                            },
                            {
                                xtype: 'numberfield',
                                itemId: 'numberValue',
                                allowBlank: false,
                                hidden: true,
                                disabled: true,
                                name: 'value',
                                fieldLabel: i18n.getKey('value'),
                                width: '100%',
                            },
                            {
                                xtype: 'combo',
                                itemId: 'booleanValue',
                                allowBlank: false,
                                editable: false,
                                hidden: true,
                                disabled: true,
                                name: 'value',
                                fieldLabel: i18n.getKey('value'),
                                width: '100%',
                                valueField: 'value',
                                displayField: 'display',
                                store: Ext.create('Ext.data.Store', {
                                    fields: [
                                        'value', 'display'
                                    ],
                                    data: [
                                        {
                                            value: true,
                                            display: 'true'
                                        }, {
                                            value: false,
                                            display: 'false'
                                        }
                                    ]
                                })
                            },
                        ],
                        bbar: {
                            items: [
                                '->',
                                {
                                    text: i18n.getKey('confirm'),
                                    width: 60,
                                    itemId: 'confirm',
                                    iconCls: 'icon_agree',
                                    handler: me.okHandler
                                },
                                {
                                    text: i18n.getKey('cancel'),
                                    width: 60,
                                    iconCls: 'icon_cancel',
                                    handler: function (view) {
                                        view.ownerCt.ownerCt.ownerCt.close();
                                    }
                                }
                            ]
                        }
                    }
                ]
                me.callParent(arguments);
            }
        });
        me.plugins = [
            Ext.create('Ext.grid.plugin.CellEditing', {
                clicksToEdit: 2,
                listeners: {
                    'beforeedit': function (editor, scopes, eOpts) {
                        var currentColumn = scopes.column;
                        var record = scopes.record;
                        if ((!me.editable) || me.readOnly) {
                            return false;
                        }
                        if (scopes.column.editable == false) {//指定列是否可以编辑，在列配置中配置editable
                            return false;
                        }
                        if (currentColumn.itemId == 'value') {

                            if (!record.isLeaf()) {
                                return false;//不是子叶节点不能编辑
                            }
                            var value = record.get('value');
                            if (typeof value == 'boolean') {
                                arguments[1].column.setEditor({
                                    xtype: 'combo',
                                    valueField: 'value',
                                    displayField: 'display',
                                    editable: false,
                                    store: Ext.create('Ext.data.Store', {
                                        fields: [
                                            'value', 'display'
                                        ],
                                        data: [{
                                            value: true,
                                            display: 'true'
                                        }, {
                                            value: false,
                                            display: 'false'
                                        }]
                                    })
                                })

                            } else if (typeof value == 'number') {
                                arguments[1].column.setEditor({
                                    xtype: 'numberfield'
                                })
                            } else {
                                arguments[1].column.setEditor({
                                    xtype: 'textfield'
                                })
                            }
                        } else if (currentColumn.itemId == 'key') {//编辑key
                            //只要上层不是是数组，就可以编辑key
                            var partnerNodeType = record.parentNode.get('type');
                            if (partnerNodeType == 'array') {
                                return false;
                            } else {

                            }
                        }
                    }
                }
            })
        ];
        me.columns = {
            items: [
                {
                    xtype: 'actioncolumn',
                    width: 50,
                    hidden: me.isHideActionColumn,
                    items: [
                        {
                            iconCls: 'icon_edit icon_margin',  // Use a URL in the icon config
                            tooltip: 'Edit',
                            isDisabled: function (treeView, rowIndex, colIndex, edit, record) {
                                if (record.parentNode.get('type') == 'array') {
                                    if (record.get('type') != 'map') {
                                        return true;
                                    }
                                } else {
                                    return false;
                                }
                            },
                            handler: function (grid, rowIndex, colIndex, a, b, record) {
                                var treePanel = grid.ownerCt;
                                var valueType = 'string';
                                var value = record.get('value');
                                if (typeof value == 'boolean') {
                                    valueType = 'boolean';
                                } else if (typeof value == 'number') {
                                    valueType = 'number';
                                } else {
                                    valueType = 'string';
                                }
                                var win = Ext.create('rootAddNodeWindow', {
                                    title: '编辑节点',
                                    editOrCreate: 'edit',
                                    record: record,
                                    treePanel: treePanel,
                                    text: record.get('text'),
                                    type: record.get('type'),
                                    valueType: valueType,
                                    value: value
                                });
                                win.show();

                            }
                        },
                        {
                            iconCls: 'icon_remove icon_margin',
                            tooltip: 'Delete',
                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                var store = view.getStore();
                                var constraintId = record.getId();
                                Ext.Msg.confirm('提示', '确定删除？', callback);

                                function callback(id) {
                                    if (id === 'yes') {
                                        record.remove();
                                    }
                                }
                            }
                        }
                    ]
                },
                Ext.Object.merge({
                    xtype: 'treecolumn',
                    text: 'key',
                    flex: 2,
                    dataIndex: 'text',
                    sortable: true,
                    itemId: 'key',
                    editor: {
                        xtype: 'textfield',
                        allowBlank: false
                    }
                }, me.keyColumnConfig),
                Ext.Object.merge({
                    text: 'value',
                    flex: 2,
                    hidden: !me.showValue,
                    dataIndex: 'value',
                    itemId: 'value',
                    sortable: true,
                    renderer: function (value) {
                        return JSAutoWordWrapStr(value);
                    },
                    editor: {
                        xtype: 'textfield',
                        defaultValue: null,
                        height: '100%',
                        //
                        getValue: function () {
                            var me = this,
                                val = me.rawToValue(me.processRawValue(me.getRawValue()));
                            if (!isNaN(new Number(String(val)))) {
                                if (String(val) == '') {
                                    me.value = null;
                                    return null;
                                }
                                //不知道为啥要转成对象
                                /* val = new Number(String(val))*/
                                me.value = val;
                                return val;
                            } else {
                                me.value = val;
                                return val;
                            }
                        }
                    }
                }, me.valueColumnConfig)
            ]
        };
        me.tbar = {
            enableOverflow: true,
            items: [
                {
                    xtype: 'button',
                    text: i18n.getKey('add') + i18n.getKey('node'),
                    iconCls: 'icon_add',
                    hidden: me.readOnly || (!me.canAddNode),
                    handler: function (btn) {
                        var treePanel = btn.up('[xtype=jsontreepanel]');
                        Ext.create('rootAddNodeWindow', {
                            title: '添加新节点',
                            record: treePanel.getRootNode(),
                            treePanel: treePanel
                        }).show()
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('expandAll'),
                    iconCls: 'icon_expandAll',
                    // hidden: me.readOnly,
                    count: 1,//更据treePanel的初始状态，设置为0，或1
                    handler: function (btn) {
                        var treepanel = btn.up('[xtype=jsontreepanel]');
                        treepanel.el.mask();
                        console.time('x');
                        Ext.suspendLayouts();//挂起布局
                        if (btn.count % 2 == 0) {
                            treepanel.collapseAll(true);
                            Ext.resumeLayouts(true);
                            treepanel.el.unmask();
                            btn.setText(i18n.getKey('expandAll'));
                            btn.setIconCls('icon_expandAll');
                        } else {
                            treepanel.expandAll();
                            Ext.resumeLayouts(true);
                            treepanel.el.unmask();
                            btn.setText(i18n.getKey('collapseAll'));
                            btn.setIconCls('icon_collapseAll');
                        }
                        btn.count++;
                        console.timeEnd('x');
                    }
                },
                {
                    xtype: 'button',
                    itemId: "copy",
                    text: i18n.getKey('copy'),
                    iconCls: 'icon_copy',
                    hidden: true,
                    handler: function (btn) {
                        navigator.clipboard.writeText(JSON.stringify(me.getValue())); //将数据写入剪贴板
                        Ext.Msg.alert(i18n.getKey('prompt'), '复制成功');
                    }
                },
                Ext.Object.merge({
                    xtype: 'button',
                    text: i18n.getKey('数据导入'),
                    iconCls: 'icon_import',
                    hidden: true,
                    handler: function (btn) {
                        var treePanel = btn.up('[xtype=jsontreepanel]');
                        var value = treePanel.getValue();
                        var win = Ext.create('Ext.window.Window', {
                            modal: true,
                            constrain: true,
                            title: i18n.getKey('导入JSON数据'),
                            treePanel: treePanel,
                            layout: 'fit',
                            width: 500,
                            height: 500,
                            items: [
                                {
                                    xtype: 'textarea',
                                    allowBlank: false,
                                    itemId: 'jsonData',
                                    vtype: 'json',
                                    value: Ext.Object.isEmpty(value) ? '' : JSON.stringify(value, null, "\t"),
                                    checkChangeBuffer: 1000,//1秒检查一次改变
                                    listeners: {
                                        change: function (view, newValue, oldValue) {
                                            try {
                                                var json = JSON.parse(newValue);
                                            } catch (e) {
                                                /*
                                                                                                Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('illlegal json'));
                                                */
                                                return;
                                            }
                                        }
                                    }
                                }
                            ],
                            bbar: [
                                '->', {
                                    xtype: 'button',
                                    text: i18n.getKey('confirm'),
                                    iconCls: 'icon_agree',
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        var textarea = win.getComponent('jsonData');
                                        var rootNode = win.treePanel.getRootNode();
                                        if (textarea.isValid()) {
                                            var json = JSON.parse(textarea.getValue());
                                            var rawDateFormTreeValue = JSJsonToTree(json);//textarea
                                            rootNode.removeAll();
                                            rootNode.appendChild(rawDateFormTreeValue.children);
                                            win.close();
                                        }
                                    }
                                },
                                {
                                    xtype: 'button',
                                    text: i18n.getKey('cancel'),
                                    iconCls: 'icon_cancel',
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        win.close();
                                    }
                                }
                            ]
                        });
                        win.show();
                    }
                }, me.importBtnConfig),
                '->',
                {
                    xtype: 'trigger',
                    itemId: 'research',
                    flex: 1,
                    maxWidth: 200,
                    minWidth: 100,
                    trigger1Cls: 'x-form-search-trigger',
                    checkChangeBuffer: 600,//延迟600毫秒
                    emptyText: '查找key',
                    onTrigger1Click: function (trigger) {//按钮操作
                        var trigger = this;
                        me.searchData(trigger, 'text');
                    },
                    listeners: {
                        'afterrender': function (textField) {
                            this.keyNav = Ext.create('Ext.util.KeyNav', textField.el, {
                                enter: function () {
                                    me.searchData(textField, 'text');
                                }, scope: this
                            });
                        }
                    }
                },
                {
                    xtype: 'trigger',
                    itemId: 'researchValue',
                    flex: 1,
                    maxWidth: 200,
                    minWidth: 100,
                    trigger1Cls: 'x-form-search-trigger',
                    checkChangeBuffer: 600,//延迟600毫秒
                    emptyText: '查找value',
                    onTrigger1Click: function (trigger) {//按钮操作
                        var trigger = this;
                        me.searchData(trigger, 'value');
                    },
                    listeners: {
                        'afterrender': function (textField) {
                            this.keyNav = Ext.create('Ext.util.KeyNav', textField.el, {
                                enter: function () {
                                    me.searchData(textField, 'value');
                                }, scope: this
                            });
                        }
                    }
                }
            ]
        };
        if (me.extraBtn) {//添加额外的自定义按钮
            for (var i = 0; i < me.extraBtn.length; i++) {
                var item = me.extraBtn[i];
                me.tbar.items.splice(item.index, 0, item.config);
            }
        }
        me.listeners = {
            'itemcontextmenu': me.showRightClickMenu
        };
        me.callParent();
    },
    isValid: function () {
        var me = this;
        return true;
    }
})

