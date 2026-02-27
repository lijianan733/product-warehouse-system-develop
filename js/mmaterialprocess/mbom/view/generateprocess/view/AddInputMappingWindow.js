/**
 * Created by nan on 2019/5/20.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.view.AddInputMappingWindow', {
    extend: 'Ext.window.Window',
    createOrEdit: 'create',
    layout: 'fit',
    contains: true,
    itemId: 'addInputMappingWindow',
    constrain: true,
    modal: true,
    record: null,
    isReadOnly: false,
    grid: null,
    listeners: {
        afterrender: function (window) {
            if (window.record) {
                var data = window.record.raw;
                var form = window.items.items[0];
                for (var i = 0; i < form.items.items.length; i++) {
                    var item = form.items.items[i];
                    if (data[item.getName()]) {
                        if (item.xtype == 'gridfield') {
                            item.store.proxy.data = data[item.getName()];
                            item.store.load();
                        } else {
                            item.setValue(data[item.getName()]);
                        }
                    }
                }
            }
        }
    },
    showExpression: function (value) {
        var me = this;
        var items = [];
        var conditions = JSON.parse(JSON.stringify(value));
        var countItems = [];
        var count = 0;
        for (var i in conditions) {
            var item = null;
            if (i == 'clazz') {
                conditions[i] = conditions[i].substring(conditions[i].lastIndexOf('.') + 1, (conditions[i].length));
            }
            if (i == 'multilingualKey') {
                continue;
            }
            if (i == 'inputs') {
                var inputFieldSet = [];
                for (var k = 0; k < conditions[i].length; k++) {
                    var config = conditions[i][k];
                    var nextItem = [];
                    for (var j in config) {
                        if (j == 'clazz') {
                            config[j] = config[j].substring(config[j].lastIndexOf('.') + 1, (config[j].length));
                        }
                        var configItem = {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey(j),
                            value: config[j]
                        };
                        if (j == 'value') {
                            var items2 = [];
                            for (var h in config[j]) {
                                if (h == 'clazz') {
                                    config[j][h] = config[j][h].substring(config[j][h].lastIndexOf('.') + 1, (config[j][h].length));
                                }
                                if (h == 'expression') {
                                    var id = JSGetUUID();
                                    var value = config[j][h];
                                    var item2 = {
                                        xtype: 'displayfield',
                                        fieldLabel: i18n.getKey(h),
                                        value: '<a href="#" id=' + id + '>' + '查看表达式' + '</a>',
                                        listeners: {
                                            render: function (display) {
                                                var clickElement = document.getElementById(id);
                                                if (!Ext.isEmpty(clickElement)) {
                                                    clickElement.addEventListener('click', function () {
                                                        me.showExpression(value)
                                                    }, false);
                                                }
                                            }
                                        }
                                    };
                                } else {
                                    var item2 = {
                                        xtype: 'displayfield',
                                        fieldLabel: i18n.getKey(h),
                                        value: config[j][h]
                                    };
                                }

                                items2.push(item2)
                            }
                            configItem = {
                                xtype: 'fieldcontainer',
                                padding: false,
                                labelAlign: 'top',
                                border: false,
                                title: i18n.getKey(j),
                                fieldLabel: i18n.getKey(j),
                                defaults: {
                                    margin: '0 0 10 30'
                                },
                                items: items2
                            };
                        }
                        nextItem.push(configItem);
                    }

                    inputFieldSet.push({
                        xtype: 'fieldset',
                        labelAlign: 'top',
                        collapsed: true,
                        title: i18n.getKey('input') + (k + 1),
                        fieldLabel: i18n.getKey('input') + (k + 1),
                        collapsible: true,
                        items: nextItem,
                        defaults: {
                            margin: '0 0 10 30'
                        }
                    });

                }
                var inputContainer = {
                    xtype: 'fieldcontainer',
                    items: inputFieldSet,
                    fieldLabel: i18n.getKey('input'),
                    labelAlign: 'top'
                }
                items.push(inputContainer);
            } else {
                item = {
                    xtype: 'displayfield',
                    fieldLabel: i18n.getKey(i),
                    value: conditions[i]
                }
                items.push(item)
            }
        }
        var form = Ext.create('Ext.form.Panel', {
            bodyPadding: 10,
            autoScroll: true,
            border: false,
            items: items
        });
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('check') + i18n.getKey('expression'),
            height: '70%',
            width: '50%',
            maximizable: true,
            modal: true,
            constrain: true,
            layout: 'fit',
            items: form
        }).show();
    },
    initComponent: function () {
        var me = this;
        var inputUnitStore = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'material',
                    type: 'object'
                }, {
                    name: 'qty',
                    type: 'object'
                }, {
                    name: 'condition',
                    type: 'object'
                }
            ],
            data: [],
            pageSize: 25,
            autoLoad: false,
            autoSync: true,
            proxy: {
                type: 'pagingmemory',
                reader: {
                    type: 'json'
                }
            }
        });
        me.title = (me.isReadOnly ? i18n.getKey('check') : i18n.getKey(me.createOrEdit)) + i18n.getKey('inputMapping');
        me.items = [
            {
                xtype: 'errorstrickform',
                border: false,
                width: 800,
                minHeight: 300,
                defaults: {
                    padding: '10 10 5 10',
                    fieldLabel: 50,
                    width: 400,
                    readOnly: me.isReadOnly
                },
                isValid: function () {
                    this.msgPanel.hide();
                    var errors = {};
                    var isValid = true;
                    this.items.items.forEach(function (f) {
                        if (!f.isValid()) {
                            isValid = false;
                            if (Ext.isObject(f.getErrors())) {
                                Ext.Object.merge(errors, f.getErrors());
                            } else {
                                errors[f.getFieldLabel()] = f.getErrors();
                            }
                        }
                    });
                    isValid ? null : this.showErrors(errors);
                    return isValid;
                },
                items: [
                    {
                        xtype: 'valueexfield',
                        name: 'techPath',
                        itemId: 'techPath',
                        fieldLabel: i18n.getKey('techPath'),
                        allowBlank: false,
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'String',
                                clazz: 'com.qpp.cgp.value.JsonPathValue',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: false

                            }
                        }
                    },
                    {
                        xtype: 'valueexfield',
                        name: 'condition',
                        itemId: 'condition',
                        fieldLabel: i18n.getKey('condition'),
                        allowBlank: true,
                        commonPartFieldConfig: {
                            uxTextareaContextData: true,
                            defaultValueConfig: {
                                type: 'Boolean',
                                clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                                typeSetReadOnly: true,
                                clazzSetReadOnly: true
                            }
                        }
                    },
                    {
                        xtype: 'gridfield',
                        fieldLabel: i18n.getKey('materials'),
                        itemId: 'materials',
                        width: 700,
                        store: inputUnitStore,
                        allowBlank: false,
                        editable: false,
                        multiSelect: true,
                        name: 'materials',
                        isValid: function () {
                            var me = this;
                            return me.validate();
                        },
                        getErrors: function () {
                            return '不允许为空';
                        },
                        gridConfig: {
                            renderTo: JSGetUUID(),
                            store: inputUnitStore,
                            height: 350,
                            width: '100%',
                            selType: 'checkboxmodel',
                            viewConfig: {
                                stripeRows: true,
                                enableTextSelection: true
                            },
                            multiSelect: true,
                            columns: [
                                {
                                    xtype: 'rownumberer',
                                    tdCls: 'vertical-middle'
                                },
                                {
                                    xtype: 'actioncolumn',
                                    width: 50,
                                    tdCls: 'vertical-middle',
                                    items: [
                                        {
                                            iconCls: me.isReadOnly ? 'icon_query' : 'icon_edit icon_margin',  // Use a URL in the icon config
                                            tooltip: me.isReadOnly ? i18n.getKey('check') : 'Edit',
                                            handler: function (grid, rowIndex, colIndex, a, b, record) {
                                                var win = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.AddInputUnitWindow', {
                                                    createOrEdit: 'edit',
                                                    record: record,
                                                    isReadOnly: me.isReadOnly,
                                                    grid: grid
                                                });
                                                win.show();
                                            }
                                        },
                                        {
                                            iconCls: 'icon_remove icon_margin',
                                            tooltip: 'Delete',
                                            disabled: me.isReadOnly,
                                            handler: function (view, rowIndex, colIndex, a, b, record) {
                                                var store = view.getStore();
                                                var constraintId = record.getId();
                                                Ext.Msg.confirm('提示', '确定删除？', callback);

                                                function callback(id) {
                                                    if (id === 'yes') {
                                                        store.proxy.data.splice(rowIndex, 1);
                                                        store.load();
                                                    }
                                                }
                                            }
                                        }
                                    ]
                                },
                                {
                                    dataIndex: 'material',
                                    tdCls: 'vertical-middle',
                                    xtype: 'componentcolumn',
                                    text: i18n.getKey('material'),
                                    flex: 1,
                                    renderer: function (value, metadata) {
                                        var id = JSGetUUID();
                                        var expression = null;
                                        var returnstr = '';
                                        for (var i in value) {
                                            if (i == 'clazz') {
                                                //returnstr += i + ' :  ' + value[i].substring(value[i].lastIndexOf('.') + 1, value[i].length) + '<br>';
                                            } else if (i == 'expression') {
                                                returnstr += i + ' : <a href="#" id=' + id + '>' + '查看表达式' + '</a>';
                                                expression = value[i];
                                            } else if (i == 'multilingualKey' || i == 'constraints') {

                                            } else {
                                                returnstr += i + ' :  ' + value[i] + '<br>';
                                            }
                                        }
                                        return {
                                            xtype: 'displayfield',
                                            value: '<div style="white-space:normal;">' + returnstr + '</div>',
                                            listeners: {
                                                render: function (display) {
                                                    var clickElement = document.getElementById(id);
                                                    if (!Ext.isEmpty(clickElement)) {
                                                        clickElement.addEventListener('click', function () {
                                                            me.showExpression(expression);
                                                        }, false);
                                                    }
                                                }
                                            }
                                        };
                                    }

                                },
                                {
                                    dataIndex: 'qty',
                                    text: i18n.getKey('qty'),
                                    tdCls: 'vertical-middle',
                                    flex: 1,
                                    xtype: 'componentcolumn',
                                    renderer: function (value, metadata) {
                                        var id = JSGetUUID();
                                        var expression = null;
                                        var returnstr = '';
                                        for (var i in value) {
                                            if (i == 'clazz') {
                                                // returnstr += i + ' :  ' + value[i].substring(value[i].lastIndexOf('.') + 1, value[i].length) + '<br>';
                                            } else if (i == 'expression') {
                                                returnstr += i + ' : <a href="#" id=' + id + '>' + '查看表达式' + '</a>';
                                                expression = value[i];
                                            } else if (i == 'multilingualKey' || i == 'constraints') {

                                            } else {
                                                returnstr += i + ' :  ' + value[i] + '<br>';
                                            }
                                        }
                                        return {
                                            xtype: 'displayfield',
                                            value: '<div style="white-space:normal;">' + returnstr + '</div>',
                                            listeners: {
                                                render: function (display) {
                                                    var clickElement = document.getElementById(id);
                                                    if (!Ext.isEmpty(clickElement)) {
                                                        clickElement.addEventListener('click', function () {
                                                            me.showExpression(expression);
                                                        }, false);
                                                    }
                                                }
                                            }
                                        };
                                    }
                                },
                                {
                                    dataIndex: 'condition',
                                    tdCls: 'vertical-middle',
                                    text: i18n.getKey('condition'),
                                    xtype: 'componentcolumn',
                                    flex: 1,
                                    renderer: function (value, metadata) {
                                        var id = JSGetUUID();
                                        var expression = null;
                                        var returnstr = '';
                                        for (var i in value) {
                                            if (i == 'clazz') {
                                                // returnstr += i + ' :  ' + value[i].substring(value[i].lastIndexOf('.') + 1, value[i].length) + '<br>';
                                            } else if (i == 'expression') {
                                                returnstr += i + ' : <a href="#" id=' + id + '>' + '查看表达式' + '</a>';
                                                expression = value[i];
                                            } else if (i == 'multilingualKey' || i == 'constraints') {

                                            } else {
                                                returnstr += i + ' :  ' + value[i] + '<br>';
                                            }
                                        }
                                        return {
                                            xtype: 'displayfield',
                                            value: '<div style="white-space:normal;">' + returnstr + '</div>',
                                            listeners: {
                                                render: function (display) {
                                                    var clickElement = document.getElementById(id);
                                                    if (!Ext.isEmpty(clickElement)) {
                                                        clickElement.addEventListener('click', function () {
                                                            me.showExpression(expression);
                                                        }, false);
                                                    }
                                                }
                                            }
                                        };
                                    }

                                }
                            ],
                            tbar: [
                                {
                                    xtype: 'button',
                                    itemId: 'addBtn',
                                    text: i18n.getKey('add'),
                                    iconCls: 'icon_add',
                                    disabled: me.isReadOnly,
                                    handler: function (btn) {
                                        var grid = btn.ownerCt.ownerCt;
                                        var win = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.AddInputUnitWindow', {
                                            createOrEdit: 'create',
                                            grid: grid
                                        })
                                        win.show();
                                    }
                                }
                            ],
                            bbar: Ext.create('Ext.PagingToolbar', {
                                store: inputUnitStore,
                                displayInfo: true,
                                displayMsg: '',
                                emptyMsg: i18n.getKey('noData')
                            })

                        }
                    }
                ]
            }
        ];
        me.bbar = [
            '->',
            {
                text: i18n.getKey('ok'),
                itemId: 'okBtn',
                disabled: me.isReadOnly,
                iconCls: 'icon_agree',
                handler: function (btn) {
                    var win = btn.ownerCt.ownerCt;
                    var form = win.items.items[0];
                    if (form.isValid()) {
                        var result = {};
                        var techPath = form.getComponent('techPath').getValue();
                        var condition = form.getComponent('condition').getValue();
                        var inputUnit = form.getComponent('materials').getSubmitValue();
                        result.techPath = techPath;
                        result.condition = condition;
                        result.materials = inputUnit;
                        if (win.record) {
                            win.grid.store.proxy.data[win.record.index] = result;
                        } else {
                            win.grid.store.proxy.data.push(result);

                        }
                        win.grid.store.load();
                        win.close();
                    }

                }
            }, {
                text: i18n.getKey('cancel'),
                iconCls: 'icon_cancel',
                handler: function (btn) {
                    btn.ownerCt.ownerCt.close()
                }
            }
        ];
        me.callParent();
    }
})
