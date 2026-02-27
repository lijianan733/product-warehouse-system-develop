/**
 * Created by nan on 2020/8/3.
 * 添加数组类型的数据，本可以用grid来显示，但该组件适用于数据只是简单的字符串数组，无层次嵌套结构的数据即一维数组，
 * 且可以自定义数据添加
 * 该组件的数据集为[{display:null,value:null}]
 */
Ext.define('Ext.ux.form.field.ArrayDataField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.arraydatafield',
    optionalData: null,//指定combo中的数据
    labelAlign: 'left',
    defaults: {},
    minHeight: 50,
    grow: true,
    _panel: null,
    selType: 'rowmodel',
    _contentId: null,
    layout: 'fit',
    tipInfo: '',
    allowBlank: true,
    panelConfig: null,
    allowChangSort: false,//是否允许拖拽移动组件
    allowDelete: true,//是否允许删除添加的数据
    resultType: 'String',//该组件获取结果和设置值的数据类型
    allowDiyInput: true,//是否允许自定字符串
    diyInputComponent: null,//自定义值获取组件
    constructor: function (config) {
        var me = this;
        me.callParent(arguments);
        if (me.optionalData) {

        } else {
            me.optionalData = [];
        }
        window.deleteItem = window.deleteItem || function (itemId) {
            var field = Ext.getCmp(itemId);
            var panel = field.ownerCt;
            panel.remove(field);
            panel.ownerCt.fireEvent('change');//触发事件
        };
    },
    initComponent: function () {
        var me = this;
        if (me.allowChangSort == true) {
            me.tipInfo ? me.tipInfo = me.tipInfo + '<br>' : '';
            me.tipInfo += '该组件允许拖拽数据项调整顺序';
        }
        me.callParent(arguments);
        me.addEvents({"change": true});
        if (me.value) {
            me.on('afterrender', function () {
                me.diySetValue(me.value);
            });
        }
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (me.allowBlank == false && me.disabled == false) {
            isValid = !Ext.isEmpty(me.getSubmitValue());
        } else {
            isValid = true;
        }
        if (isValid) {
            me.clearError();
            me.unsetActiveError();
        } else {
            me.setActiveError('不允许为空');
            me.renderActiveError();
        }
        if (me.rendered && me.getComponent('arrayInnerPanel').rendered == true) {
            me.getComponent('arrayInnerPanel').body.dom.style.borderColor = (isValid ? 'silver' : '#cf4c35');
        }
        me.doLayout();
        return isValid;
    },
    getErrors: function () {
        return '不允许为空'
    },
    clearError: function () {
        var me = this;
        if (me.errorEl) {
            //隐藏错误提示信息的dom
            me.errorEl.dom.setAttribute('style', 'display: none');
        }
    },
    onRender: function () {
        this.callParent(arguments);
        this.initPanel();
    },
    onDragEnter: function (dom) {
        var id = arguments[0].dom.id;
        Ext.get(id).dom.style.border = "dashed #94c700 2px";
    },
    onDragOut: function (dom) {
        var id = arguments[0].dom.id;
        Ext.get(id).dom.style.border = "solid #000 0px";
    },
    /**
     * 放下后的处理
     * @param target
     * @param e
     * @param id
     */
    afterDragDrop: function (args, dd, event, opt) {
        var me = this;
        var targetElId = args.dom.id;
        var sourceElId = opt.sourceEl.id
        if (targetElId != sourceElId) {
            var targetEl = Ext.getCmp(targetElId);
            var sourceEl = Ext.getCmp(sourceElId);
            var container = targetEl.ownerCt;
            var targetElIndex = container.items.indexOf(targetEl);
            var sourceElElIndex = container.items.indexOf(sourceEl);
            container.items.remove(targetEl);
            container.items.insert(targetElIndex, sourceEl);
            container.items.insert(sourceElElIndex, targetEl);
            for (var i = 0; i < container.items.items.length; i++) {
                container.items.items[i].el.dom.style.border = "solid #000 0px";
            }
            container._isLayoutRoot = true;
            container.updateLayout();
            container._isLayoutRoot = false;
        } else {
        }
    },
    initPanel: function () {
        var me = this;
        me.panelConfig = Ext.merge({
            autoScroll: true,
            layout: 'anchor',
            renderTo: document.getElementById(me._contentId),
            bodyStyle: {
                borderColor: 'silver #d9d9d9 #d9d9d9',
                'white-space': 'break-spaces'
            },
            dockedItems: [
                {
                    xtype: 'toolbar',
                    dock: 'right',
                    width: 80,
                    layout: {
                        type: 'vbox',
                        align: 'center'
                    },
                    items: [
                        {
                            xtype: 'button',
                            dock: 'right',
                            disabled: me.readOnly,
                            iconCls: 'icon_add',
                            width: 60,
                            margin: '5 0 0 5',
                            text: i18n.getKey('add'),
                            handler: function (button) {
                                me.addNewItem(me);
                            }
                        }
                    ]
                }
            ],
            itemId: 'arrayInnerPanel',
            items: [],
            minHeight: me.minHeight,
            maxHeight: me.maxHeight,
        }, me.panelConfig);
        me._panel = new Ext.panel.Panel(me.panelConfig);
        me._panel.on('add', function () {
            me.isValid();
        });
        me._panel.on('remove', function () {
            me.isValid();
        });
        me.add(me._panel);
        me._panel.on('afterrender', function () {
            var panel = this;
            if (panel.ownerCt.allowChangSort == true) {
                new Ext.dd.DragZone(panel.el, {
                    ddGroup: 'someGroup',
                    /*
                                        afterDragDrop: panel.ownerCt.afterDragDrop,
                    */
                    /*  onDragEnter: panel.ownerCt.onDragEnter,
                      onDragOut: panel.ownerCt.onDragOut,*/
                    getDragData: function (e) {
                        var sourceEl = e.getTarget('.componentItem', 10);
                        if (sourceEl) {
                            var d = sourceEl.cloneNode(true);
                            d.id = Ext.id();
                            return {
                                ddel: d,
                                sourceEl: sourceEl,
                                repairXY: Ext.fly(sourceEl).getXY(),
                            }
                        }
                    },
                });
                new Ext.dd.DropZone(panel.el, {
                    ddGroup: 'someGroup',
                    onNodeEnter: panel.ownerCt.onDragEnter,
                    onNodeOut: panel.ownerCt.onDragOut,
                    getTargetFromEvent: function (e) {
                        var sourceElId = this.DDMInstance?.dragCurrent?.dragData?.sourceEl.id;
                        var dom = e.getTarget('.componentItem');
                        if (Ext.isEmpty(dom)) {
                            return null;
                        } else {
                            if (sourceElId == dom.id) {
                                return false;
                            }
                            if (dom) {
                                //获取到所属View
                                return {
                                    dom: dom
                                }
                            }
                        }
                    },
                    onNodeDrop: panel.ownerCt.afterDragDrop
                });
            }
        });
    },
    reset: function () {
        this._panel.removeAll();
    },
    getPanel: function () {
        return this._panel;
    },
    setReadOnly: function (readOnly) {
        var me = this;
        var toolbar = me._panel.getDockedItems('toolbar[dock="right"]')[0];
        toolbar.items.items[0].setDisabled(readOnly);
    },
    setDisabled: function () {
        var me = this;
        me.callParent(arguments);
        if (me._panel) {
            me._panel.setDisabled(false);
        }
    },
    getSubmitValue: function () {
        var me = this;
        var value = [];
        var fieldArray = me._panel.items.items;
        for (var i = 0; i < fieldArray.length; i++) {
            var field = fieldArray[i];
            value.push(field.realValue);
        }
        if (me.resultType == 'Array') {
        } else {
            value = value.toString();
        }
        return value;
    },
    setSubmitValue: function (value) {
        var me = this;
        me.reset();
        if (Ext.isEmpty(value)) {
            me.reset();
        } else {
            var itemArray = [];
            if (Ext.isArray(value)) {
                itemArray = value;
            } else if (Ext.isString(value)) {
                itemArray = value.split(",");
            } else {
                throw Error('value非数组，或无法转换为数组');
            }
            for (var i = 0; i < itemArray.length; i++) {
                me.setSingleValue(itemArray[i]);
            }
        }
        me.fireEvent('change');//触发事件
    },
    setSingleValue: function (value) {
        var me = this;
        var panel = me._panel;
        var imgUrl = path + 'ClientLibs/extjs/resources/themes/images/shared/fam/remove.png';
        var id = JSGetUUID();
        var displayName = value;
        for (var i = 0; i < me.optionalData.length; i++) {
            var item = me.optionalData[i];
            if (value == item['value']) {
                displayName = item['display'];
                break;
            }
        }
        var objDisplay = {
            id: id,
            hideLabel: true,
            realValue: value,
            style: 'display:-webkit-inline-box;',
            html: "<div style='display: table-row-group;white-space:normal;word-wrap:break-word; overflow:hidden;' id = '" + id + "' class='itemDiv'>" + displayName +
                "<img title='删除' style='cursor: pointer;    visibility:" + (me.allowDelete ? 'visible' : 'hidden') + ";vertical-align: middle;width:15px; height:15px' src='" + imgUrl + "' onclick='deleteItem(\"" + id + "\")'/>" + '&nbsp&nbsp&nbsp' + "</div></p>"
        };
        var displayField = Ext.Object.merge(objDisplay, {
            xtype: 'component',
            cls: 'componentItem'
        });
        panel.add(displayField);

    },
    addNewItem: function (diyemailsfieldcomponent) {
        var me = this;
        var items = me.diyInputComponent || [
            {
                xtype: 'multicombobox',
                itemId: 'newItem',
                name: 'newItem',
                width: '100%',
                margin: '10 25 5 25',
                valueField: 'value',
                allowBlank: false,
                autoSelect: false,
                editable: me.allowDiyInput,
                emptyText: me.allowDiyInput ? '若选项无符合的值,可自行输入' : null,
                displayField: 'display',
                multiSelect: true,
                queryMode: 'local',
                store: Ext.create('Ext.data.Store', {
                    fields: [
                        'value', 'display'
                    ],
                    data: me.optionalData
                }),
                listeners: {
                    //回车监听
                    specialkey: function (field, e) {
                        var form = field.ownerCt;
                        if (e.getKey() == e.ENTER) {
                            
                            var btn = form.getDockedItems('toolbar[dock="bottom"]')[0].getComponent('add');
                            btn.handler(btn);
                        }
                    },
                }
            }
        ];
        var win = Ext.create("Ext.window.Window", {
            title: i18n.getKey('添加数据'),
            modal: true,
            layout: 'fit',
            items: [
                {
                    xtype: 'form',
                    border: false,
                    fieldLabel: false,
                    minWidth: 400,
                    layout: {
                        type: 'vbox',
                        align: 'center',
                        pack: 'center'
                    },
                    items: items,
                    bbar: [
                        '->',
                        {
                            xtype: 'button',
                            text: i18n.getKey('add'),
                            iconCls: 'icon_agree',
                            itemId: 'add',
                            handler: function () {
                                var form = this.ownerCt.ownerCt;
                                if (form.isValid()) {
                                    var repeatValue = [];
                                    var dataArray = me.getSubmitValue() || [];
                                    if (Ext.isArray(dataArray)) {

                                    } else {
                                        dataArray = dataArray.split(',');
                                    }
                                    var newItemField = form.items.items[0];
                                    var newItems = '';
                                    if (newItemField.diyGetValue) {
                                        newItems = newItemField.diyGetValue();
                                    } else {
                                        newItems = newItemField.getValue();
                                    }
                                    if (!Ext.isArray(newItems)) {
                                        newItems = [newItems];
                                    }
                                    me.suspendLayouts();
                                    var newData = dataArray;
                                    for (var i = 0; i < newItems.length; i++) {
                                        var newItem = newItems[i];
                                        if (!Ext.Array.contains(dataArray, newItem)) {
                                            newData.push(newItem);
                                        } else {
                                            repeatValue.push(i18n.getKey(newItem));
                                        }
                                        if (!Ext.isEmpty(repeatValue)) {
                                            Ext.Msg.alert(i18n.getKey('prompt'), repeatValue + '已存在,请不要重复添加')
                                        }
                                    }
                                    me.setSubmitValue(newData);
                                    me.resumeLayouts();
                                    me.doLayout();
                                    win.close();
                                }
                            }
                        },
                        {
                            xtype: 'button',
                            iconCls: 'icon_cancel',
                            text: i18n.getKey('cancel'),
                            handler: function () {
                                win.close();
                            }
                        }
                    ]
                }
            ]

        });
        win.show();
    },
    setValue: function (data) {
        var me = this;
        me.setSubmitValue(data);
    },
    getValue: function () {
        var me = this;
        return me.getSubmitValue();
    },
    diySetValue: function (data) {
        var me = this;
        me.setSubmitValue(data);
    },
    diyGetValue: function () {
        var me = this;
        return me.getSubmitValue();
    },
    clearInvalid: function () {
        var me = this;
        me.clearError();
    }
})
