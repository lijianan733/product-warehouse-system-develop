/**
 * @author xiu
 * @date 2024/7/16
 */
Ext.define('CGP.compose.pageconfig.view.DescriptionPageConfig', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.descriptionPageConfig',
    collapsible: false,
    defaultType: 'displayfield',
    border: '0 0 0 0',
    layout: 'anchor',
    defaults: {
        labelAlign: 'left',
        labelWidth: 150,
        msgTarget: 'side',
        width: 500,
    },
    getName: function () {
        return this.name;
    },
    getValue: function () {
        var me = this,
            container = me.getComponent('container'),
            items = container.items.items,
            {disabled} = container,
            result = [];

        if (!disabled) {
            items.forEach(item => {
                var {disabled} = item;
                if (!disabled) {
                    result.push(item.diyGetValue ? item.diyGetValue() : item.getValue());
                }
            })
        }

        return result;
    },
    setValue: function (data) {
        var me = this,
            clazzGather = {
                "com.qpp.page.page.config.description.FixedDescriptionPageConfig": {
                    fun: function (data) {
                        me.createTypeFieldContainer('fixedDescriptionPageConfig', data);
                    }
                },
                "com.qpp.page.page.config.description.PreprocessDescriptionPageConfig": {
                    fun: function (data) {
                        me.createTypeFieldContainer('preprocessDescriptionPageConfig', data);
                    }
                }
            }

        data.forEach(item => {
            var {clazz} = item,
                object = clazzGather[clazz],
                {fun} = object;

            fun(item);
        })
    },
    setReadOnly: function (readOnly) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            me.items.items[i].setReadOnly(readOnly);
        }
    },
    createTypeFieldContainer: function (type, data) {
        var me = this,
            controller = Ext.create('CGP.compose.pageconfig.controller.Controller'),
            container = me.getComponent('container'),
            dspagetemplateconfigStore = Ext.create('CGP.compose.dspagetemplateconfig.store.Dspagetemplateconfig', {
                autoLoad: false
            }),
            typeGather = {
                preprocessDescriptionPageConfig: {
                    text: '预处理模板配置',
                    items: function () {
                        var result = [
                            {
                                name: 'clazz',
                                xtype: 'combo',
                                editable: false,
                                hidden: true,
                                width: 500,
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'com.qpp.page.page.config.description.FixedDescriptionPageConfig',
                                            display: '固定模板配置'
                                        },
                                        {
                                            value: 'com.qpp.page.page.config.description.PreprocessDescriptionPageConfig',
                                            display: '预处理模板配置'
                                        }
                                    ]
                                }),
                                displayField: 'display',
                                valueField: 'value',
                                fieldLabel: '模板配置类型',
                                itemId: 'clazz',
                                value: 'com.qpp.page.page.config.description.PreprocessDescriptionPageConfig'
                            },
                            {
                                name: 'type',
                                itemId: 'type',
                                xtype: 'combo',
                                editable: false,
                                allowBlank: false,
                                width: 400,
                                labelWidth: 130,
                                value: 'IN_PLACEHOLDER',
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'IN_PLACEHOLDER',
                                            display: '占位符中间'
                                        },
                                        {
                                            value: 'IMPRESSION_EDGE',
                                            display: '大版边缘'
                                        }
                                    ]
                                }),
                                displayField: 'display',
                                valueField: 'value',
                                fieldLabel: '描述Page插入位置',
                            },
                            {
                                name: 'format',
                                itemId: 'format',
                                xtype: 'combo',
                                editable: false,
                                allowBlank: false,
                                width: 400,
                                value: 'SVG',
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'SVG',
                                            display: 'SVG'
                                        },
                                        {
                                            value: 'PDF',
                                            display: 'PDF'
                                        }
                                    ]
                                }),
                                displayField: 'display',
                                valueField: 'value',
                                fieldLabel: '模板文件类型',
                            },
                            {
                                xtype: 'gridcombo',
                                name: 'pageTemplateId',
                                itemId: 'pageTemplateId',
                                allowBlank: false,
                                fieldLabel: i18n.getKey('远程模板ID'),
                                multiSelect: false,
                                displayField: 'displayName',
                                valueField: '_id',
                                store: dspagetemplateconfigStore,
                                editable: false,
                                width: 500,
                                valueType: 'id',
                                matchFieldWidth: false,
                                filterCfg: {
                                    minHeight: 80,
                                    layout: {
                                        type: 'column',
                                        columns: 2
                                    },
                                    defaults: {
                                        width: 350,
                                        labelAlign: 'right',
                                        layout: 'anchor',
                                        style: 'margin-right:20px; margin-top : 5px;',
                                    },
                                    items: [
                                        {
                                            id: 'idSearchField',
                                            name: '_id',
                                            xtype: 'numberfield',
                                            hideTrigger: true,
                                            fieldLabel: i18n.getKey('id'),
                                            itemId: 'id'
                                        },
                                        {
                                            id: 'code',
                                            name: 'pageType',
                                            xtype: 'textfield',
                                            hideTrigger: true,
                                            fieldLabel: i18n.getKey('pageType'),
                                            itemId: 'pageType'
                                        }
                                    ]
                                },
                                gridCfg: {
                                    store: dspagetemplateconfigStore,
                                    height: 300,
                                    width: 800,
                                    columns: [
                                        {
                                            text: i18n.getKey('id'),
                                            dataIndex: '_id',
                                        },
                                        {
                                            text: i18n.getKey('pageType'),
                                            dataIndex: 'pageType',
                                            flex: 1,
                                        },
                                        {
                                            text: i18n.getKey('displayName'),
                                            dataIndex: 'displayName',
                                            flex: 1,
                                        },
                                        {
                                            text: i18n.getKey('templateFileName'),
                                            dataIndex: 'templateFileName',
                                            flex: 1,
                                        }
                                    ],
                                    bbar: Ext.create('Ext.PagingToolbar', {
                                        store: dspagetemplateconfigStore,
                                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                        emptyMsg: i18n.getKey('noData')
                                    })
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    data && me.setInitialValue([data]);
                                },
                            },
                            {
                                xtype: 'gridfieldwithcrudv2',
                                itemId: 'params',
                                name: 'params',
                                fieldLabel: '请求参数',
                                width: 500,
                                minHeight: 200,
                                msgTarget: 'none',
                                allowBlank: false,
                                autoScroll: true,
                                gridConfig: {
                                    autoScroll: true,
                                    minHeight: 100,
                                    maxHeight: 200,
                                    tbar: {
                                        btnConfig: {
                                            hidden: false,
                                            itemId: 'clear',
                                            text: i18n.getKey('清空'),
                                            iconCls: 'icon_clear',
                                            tooltip: i18n.getKey('清空所有数据'),
                                            margin: '0 0 0 5',
                                            handler: function (btn) {
                                                var store = btn.up('grid').store,
                                                    data = store.proxy.data;

                                                Ext.Msg.confirm('提示', i18n.getKey('确定要清空所有数据吗？'), function (select) {
                                                    if (select === 'yes') {
                                                        JSShowNotification({
                                                            type: 'success',
                                                            title: i18n.getKey('成功清空所有数据'),
                                                            callback: function () {
                                                                store.proxy.data = [];
                                                                store.load();
                                                            },
                                                        })
                                                    }
                                                })
                                            }
                                        },
                                        btnHelp: {
                                            hidden: false,
                                            itemId: 'synchronization',
                                            text: i18n.getKey('同步参数'),
                                            width: 100,
                                            iconCls: 'icon_export',
                                            tooltip: i18n.getKey('同步模板配置参数'),
                                            margin: '0 0 0 5',
                                            handler: function (btn) {
                                                var page = me.ownerCt.ownerCt,
                                                    result = [],
                                                    controller = Ext.create('CGP.compose.pageconfig.controller.Controller'),
                                                    getValue = controller.getConfigValue(page),
                                                    {templateConfig} = getValue,
                                                    {params} = templateConfig,
                                                    store = btn.up('grid').store,
                                                    data = store.proxy.data;

                                                if (params) {
                                                    var originKeyGather = []
                                                    data.forEach(item => {
                                                        originKeyGather.push(item.key)
                                                    })

                                                    params.forEach(item => {
                                                        if (!originKeyGather.includes(item.key)) {
                                                            result.push(item)
                                                        }
                                                    })

                                                    JSShowNotification({
                                                        type: 'success',
                                                        title: i18n.getKey('成功同步模板配置参数!'),
                                                        callback: function () {
                                                            store.proxy.data.push(...result);
                                                            store.load();
                                                        },
                                                    })
                                                } else {
                                                    JSShowNotification({
                                                        type: 'info',
                                                        title: i18n.getKey('未获取到模板配置参数!'),
                                                    })
                                                }
                                            }
                                        }
                                    },
                                    store: Ext.create('Ext.data.Store', {
                                        autoSync: true,
                                        fields: [
                                            {name: 'key', type: 'string'},
                                            {name: 'value', type: 'object'}
                                        ],
                                        data: []
                                    }),
                                    columns: [
                                        {
                                            text: i18n.getKey('key'),
                                            dataIndex: 'key'
                                        },
                                        {
                                            text: i18n.getKey('value'),
                                            flex: 1,
                                            dataIndex: 'value',
                                            xtype: 'valueexcomponentcolumn',
                                            nullCanEdit: false,//在渲染时，如果valueEx值为null,是否返回null，还是一个编辑的按钮
                                            canChangeValue: false
                                        },
                                    ]
                                },
                                winConfig: {
                                    winTitle: '添加_请求参数',
                                    formConfig: {
                                        items: [
                                            {
                                                name: 'key',
                                                itemId: 'key',
                                                allowBlank: false,
                                                xtype: 'textfield',
                                                fieldLabel: i18n.getKey('key')
                                            },
                                            {
                                                name: 'value',
                                                itemId: 'value',
                                                allowBlank: false,
                                                xtype: 'valueexfield',
                                                fieldLabel: i18n.getKey('value'),
                                                commonPartFieldConfig: {
                                                    defaultValueConfig: {
                                                        type: 'Number',
                                                        clazz: 'com.qpp.cgp.value.ExpressionValueEx',
                                                        typeSetReadOnly: false,
                                                        clazzSetReadOnly: false

                                                    }
                                                }
                                            }
                                        ]
                                    }
                                },
                                diySetValue: function (data) {
                                    var me = this;
                                    console.log(data)
                                    data && me.setSubmitValue(data);
                                },
                            }
                        ];
                        return result;
                    }
                },
                fixedDescriptionPageConfig: {
                    text: '固定模板配置',
                    items: function () {
                        var result = [
                            {
                                name: 'clazz',
                                xtype: 'combo',
                                editable: false,
                                hidden: true,
                                width: 500,
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'com.qpp.page.page.config.description.FixedDescriptionPageConfig',
                                            display: '固定模板配置'
                                        },
                                        {
                                            value: 'com.qpp.page.page.config.description.PreprocessDescriptionPageConfig',
                                            display: '预处理模板配置'
                                        }
                                    ]
                                }),
                                displayField: 'display',
                                valueField: 'value',
                                fieldLabel: '模板配置类型',
                                itemId: 'clazz',
                                value: 'com.qpp.page.page.config.description.FixedDescriptionPageConfig'
                            },
                            {
                                name: 'type',
                                itemId: 'type',
                                xtype: 'combo',
                                editable: false,
                                allowBlank: false,
                                width: 400,
                                labelWidth: 130,
                                value: 'IN_PLACEHOLDER',
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'IN_PLACEHOLDER',
                                            display: '占位符中间'
                                        },
                                        {
                                            value: 'IMPRESSION_EDGE',
                                            display: '大版边缘'
                                        }
                                    ]
                                }),
                                displayField: 'display',
                                valueField: 'value',
                                fieldLabel: '描述Page插入位置',
                            },
                            {
                                name: 'format',
                                itemId: 'format',
                                xtype: 'combo',
                                editable: false,
                                allowBlank: false,
                                width: 400,
                                value: 'SVG',
                                store: Ext.create('Ext.data.Store', {
                                    fields: ['value', 'display'],
                                    data: [
                                        {
                                            value: 'SVG',
                                            display: 'SVG'
                                        },
                                        {
                                            value: 'PDF',
                                            display: 'PDF'
                                        }
                                    ]
                                }),
                                displayField: 'display',
                                valueField: 'value',
                                fieldLabel: '模板文件类型',
                            },
                            {
                                xtype: 'templatefield',
                                editable: false,
                                hidden: false,
                                disabled: false,
                                allowBlank: false,
                                width: 500,
                                fieldLabel: '模板文件',
                                name: 'file',
                                itemId: 'file',
                                url: composingPath + 'api/templates/upload?type=',
                                useType: 'PAGE',
                                allowFileType: ['.svg', '.pdf'],
                                downloadUrl: adminPath.split('cgp-rest')[0] + 'file/static/composingv2/template/page/'
                            },
                        ];
                        return result;
                    }
                }
            },
            {text, items} = typeGather[type],
            result = {
                xtype: 'uxfieldset',
                width: 600,
                name: 'test_input',
                title: JSCreateFont('green', true, text),
                collapsible: true,
                autoScroll: true,
                defaults: {
                    width: 300,
                    margin: '10 25 10 25',
                },
                diySetValue: function (data) {
                    var me = this,
                        items = me.items.items;
                    items.forEach(item => {
                        var {name} = item;
                        item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                    })
                },
                legendItemConfig: {
                    disabledBtn: {
                        hidden: true,
                        disabled: true,
                        isUsable: true,//初始化时，是否是禁用
                    },
                    deleteBtn: {
                        hidden: false,
                        disabled: false,
                    }
                },
                items: items(),
                listeners: {
                    afterrender: function (comp) {
                        data && comp.diySetValue(data);
                    }
                }
            };

        container.add(result);
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'toolbar',
                bodyStyle: 'border-color:white;',
                color: 'black',
                width: '100%',
                height: 50,
                border: '0 0 1 0',
                itemId: 'filters',
                isFormField: false,
                isValid: function () {
                    return true
                },
                getName: function () {
                    var me = this;
                    return me?.name;
                },
                validate: function () {
                    var me = this;
                    return me.isValid();
                },
                getErrors: function () {
                    return '不允许为空';
                },
                clearInfo: function () {
                    var me = this;
                    const items = me.items.items;
                    items.forEach(item => {
                        item.removeAll();
                    })
                },
                getFieldLabel: function (comp) {
                    var me = this;
                    return me?.title;
                },
                items: [
                    {
                        xtype: 'displayfield',
                        fieldLabel: false,
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey('描述Page配置') + '</font>'
                    },
                    /* {
                         xtype: 'button',
                         itemId: 'help',
                         iconCls: 'icon_help',
                         componentCls: 'btnOnlyIcon',
                         tooltip: '根据订单项中关联产品的PMVT的中PCS来生成page',
                     },*/
                    {
                        xtype: 'button',
                        itemId: 'button',
                        iconCls: 'icon_cancel',
                        componentCls: 'btnOnlyIcon',
                        count: 0,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt,
                                container = form.getComponent('container');

                            container.setVisible(btn.count % 2);
                            container.setDisabled(!btn.count % 2);
                            btn.setIconCls(btn.count % 2 ? 'icon_cancel' : 'icon_add');
                            btn.count++;
                        }
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_add',
                        margin: '0 0 0 5',
                        menu: [
                            {
                                itemId: 'fixedDescriptionPageConfig',
                                text: i18n.getKey('固定模板配置'),
                                handler: function (btn) {
                                    var button = btn.ownerCt.ownerButton;
                                    me.createTypeFieldContainer('fixedDescriptionPageConfig');
                                }
                            },
                            {
                                itemId: 'preprocessDescriptionPageConfig',
                                text: i18n.getKey('预处理模板配置'),
                                handler: function (btn) {
                                    var button = btn.ownerCt.ownerButton;
                                    me.createTypeFieldContainer('preprocessDescriptionPageConfig');
                                }
                            },
                        ]
                    },
                    {
                        xtype: 'button',
                        text: i18n.getKey('清空'),
                        iconCls: 'icon_clear',
                        margin: '0 0 0 5',
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt,
                                container = form.getComponent('container');

                            Ext.Msg.confirm(i18n.getKey('prompt'), '是否清空所有内容?', function (selector) {
                                if (selector === 'yes') {
                                    container.removeAll();
                                }
                            })
                        }
                    },
                ]
            },
            {
                xtype: 'uxfieldcontainer',
                itemId: 'container',
                name: 'container',
                width: '100%',
                autoScroll: true,
                layout: {
                    type: 'column',
                    columns: 2
                },
                defaults: {
                    margin: '20 25 10 25',
                },
                items: [],
            }
        ]
        me.callParent();
    }
})
