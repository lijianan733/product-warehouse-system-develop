/**
 * Created by nan on 2019/5/18.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.generateprocess.view.BaseInfoForm', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    itemId: 'baseInfoForm',
    border: false,
    defaults: {
        margin: '10 5 5 10',
        width: 450,
        labelWidth: 100
    },
    isReadOnly: false,
    createOrEdit: 'create',
    recordCount: null,//记录的总记录条数，用于生成版本号
    inputMapping: null,//记录inputMappingGird
    techType: null,//标识选中的tech类型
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
    setFormValue: function (value) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (value[item.getName()]) {
                if (item.xtype == 'gridfield') {
                    item.setSubmitValue(value[item.getName()])
                } else {
                    item.setValue(value[item.getName()]);

                }
            }
        }
    },
    getFormValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.getName() == 'tech') {
                result['tech'] = item.getArrayValue();
            } else if (item.getName() == 'isCritical') {
                result[item.name] = item.getSubmitValue();
            } else {
                result[item.getName()] = item.getValue();
            }
        }
        return result;
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.controller.Controller');
        var techStore = Ext.create('CGP.mmaterialprocess.technology.store.Technology', {
            remoteSort: true
        });
        var inputMappingStore = Ext.create('Ext.data.Store', {
            fields: [
                {
                    name: 'teachPath',
                    type: 'object'
                },
                {
                    name: 'materials',
                    type: 'array'
                },
                {
                    name: 'condition',
                    type: 'object'
                }
            ]

        });
        me.defaults.readOnly = me.isReadOnly;
        me.items = [
            {
                name: 'description',
                itemId: 'description',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('description'),
                allowBlank: false
            },
            {
                name: 'name',
                itemId: 'name',
                xtype: 'textfield',
                fieldLabel: i18n.getKey('name'),
                allowBlank: false
            },
            {
                name: 'condition',
                itemId: 'condition',
                xtype: 'valueexfield',
                fieldLabel: i18n.getKey('condition'),
                allowBlank: false,
                commonPartFieldConfig: {
                    uxTextareaContextData: true,
                    expressionConfig: {
                        /*textareaConfig: {
                            value: 'function(){return true}'
                        }*/
                    },
                    defaultValueConfig: {
                        type: 'Boolean',
                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                        typeSetReadOnly: true,
                        clazzSetReadOnly: true

                    }
                }
            },
            {
                name: 'version',
                itemId: 'version',
                readOnly: true,
                fieldStyle: 'background-color: silver',//设置文本框的样式
                xtype: 'numberfield',
                fieldLabel: i18n.getKey('version'),
                allowBlank: false,
                value: parseInt(me.recordCount) + 1
            },
            {
                name: 'tech',
                itemId: 'tech',
                xtype: 'gridcombo',
                fieldLabel: i18n.getKey('technology'),
                allowBlank: false,
                readOnly: me.createOrEdit == 'edit' ? true : false,
                fieldStyle: me.createOrEdit == 'edit' ? 'background-color: silver' : null,//设置文本框的样式
                displayField: 'name',
                valueField: '_id',
                store: techStore,
                multiSelect: false,
                editable: false,
                matchFieldWidth: false,
                defaultListConfig: {
                    emptyText: '',
                    loadingText: 'Loading...',
                    loadingHeight: 70,
                    minWidth: 70,
                    maxHeight: 350,
                    shadow: 'sides'
                },
                gridCfg: {
                    store: techStore,
                    height: 300,
                    width: 550,
                    viewConfig: {
                        enableTextSelection: true
                    },
                    columns: [
                        {
                            xtype: 'rownumberer',
                            width: 40
                        },
                        {
                            text: i18n.getKey('id'),
                            width: 80,
                            tdCls: 'vertical-middle',
                            dataIndex: '_id'
                        },
                        {
                            text: i18n.getKey('name'),
                            width: 200,
                            tdCls: 'vertical-middle',
                            dataIndex: 'name'
                        },
                        {
                            text: i18n.getKey('type'),
                            dataIndex: 'clazz',
                            xtype: 'gridcolumn',
                            flex: 1,
                            tdCls: 'vertical-middle',
                            sortable: true,
                            renderer: function (value, metadata) {
                                var resultValue = value.split('.').pop();
                                return '<div style="color: green">' + i18n.getKey(resultValue) + '</div>';
                            }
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
                                xtype: 'textfield',
                                fieldLabel: i18n.getKey('id'),
                                name: '_id',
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
                                handler: controller.searchTech,
                                width: 80
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('clear'),
                                handler: controller.clearParams,
                                width: 80
                            }
                        ]
                    },
                    bbar: Ext.create('Ext.PagingToolbar', {
                        store: techStore,
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        emptyMsg: i18n.getKey('noData')
                    })
                },
                listeners: {
                    change: function (gridCombo, newValue, oldValue) {
                        if (newValue) {
                            try {
                                me.techType = newValue[gridCombo.getSubmitValue().pop()].clazz;
                            } catch (e) {
                                return;
                            }
                            var form = gridCombo.ownerCt;
                            var tab = form.ownerCt;
                            var inputMappingGrid = form.inputMapping;
                            if (me.techType == 'com.qpp.qris.eds.domain.tech.TechRouting') {
                                if (me.createOrEdit == 'create') {
                                    tab.remove(form.inputMapping);
                                    var newInputMappingGrid = Ext.create('CGP.mmaterialprocess.mbom.view.generateprocess.view.InputMappingGrid', {
                                        title: i18n.getKey(me.createOrEdit) + i18n.getKey('inputMapping'),
                                        createOrEdit: me.createOrEdit,
                                        isReadOnly: me.isReadOnly
                                    });
                                    form.inputMapping = newInputMappingGrid;
                                    tab.add(newInputMappingGrid);
                                } else {
                                    tab.add(inputMappingGrid);
                                }
                            } else {
                                tab.remove(inputMappingGrid);
                            }
                        }
                    }
                }
            },
            {
                name: 'isCritical',
                xtype: 'gridfield',
                colspan: 2,
                width: 600,
                //allowBlank: false,
                gridConfig: {
                    store: Ext.create("CGP.mmaterialprocess.mbom.view.generateprocess.store.CriticalStore"),
                    height: 250,
                    width: '100%',
                    columns: [
                        {
                            xtype: 'actioncolumn',
                            itemId: 'actioncolumn',
                            width: 60,
                            sortable: false,
                            resizable: false,
                            menuDisabled: true,
                            items: [
                                {
                                    iconCls: 'icon_edit icon_margin',
                                    itemId: 'actionedit',
                                    tooltip: 'Edit',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        var record = store.getAt(rowIndex);
                                        controller.editCritical(store, record, 'modify');
                                    }
                                },
                                {
                                    iconCls: 'icon_remove icon_margin',
                                    itemId: 'actionremove',
                                    tooltip: 'Remove',
                                    handler: function (view, rowIndex, colIndex) {
                                        var store = view.getStore();
                                        store.removeAt(rowIndex);
                                    }
                                }
                            ]
                        },
                        {
                            text: i18n.getKey('type'),
                            sortable: false,
                            dataIndex: 'type'
                        },
                        {
                            xtype: 'valueexcomponentcolumn',
                            text: i18n.getKey('required'),
                            dataIndex: 'required',
                            tdCls: 'vertical-middle',
                            itemId: 'required',
                            nullCanEdit: false,
                            canChangeValue: false,
                        }
                    ],
                    tbar: [
                        {
                            text: i18n.getKey('add') + i18n.getKey('critical'),
                            iconCls: 'icon_create',
                            handler: function () {
                                var store = this.ownerCt.ownerCt.getStore();
                                controller.editCritical(store, null, 'new');
                            }
                        }
                    ]

                },
                fieldLabel: i18n.getKey('critical'),
                itemId: 'isCritical',
                id: 'isCritical'
            }
        ];
        me.callParent();
    },

})

