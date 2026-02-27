/**
 * Created by nan on 2020/6/22.
 */
Ext.Loader.syncRequire(["CGP.common.field.TemplateUpload"]);
Ext.define('CGP.compose.pageconfig.view.TemplateConfigFieldSet', {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.templateconfigfieldset',
    collapsible: false,
    border: '1 0 0 0 ',
    margin: 5,
    defaultType: 'displayfield',
    layout: 'anchor',
    width: '100%',
    flex: 1,
    defaults: {
        labelAlign: 'left',
        labelWidth: 150,
        msgTarget: 'side',
    },
    getName: function () {
        return 'templateConfig'
    },
    getValue: function () {
        var me = this;
        var result = {};
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.disabled == false) {
                if (item.xtype == 'gridfieldwithcrud') {
                    result[item.name] = item.getSubmitValue();
                } else if (item.xtype == 'gridcombo') {
                    result[item.name] = item.getSubmitValue()[0];
                } else {
                    result[item.name] = item.getValue();
                }
            }
        }
        return result;
    },
    setValue: function (data) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (data[item.name]) {
                if (item.xtype == 'gridfieldwithcrud') {
                    item.setSubmitValue(data[item.name]);
                } else if (item.xtype == 'gridcombo') {
                    item.setInitialValue([data[item.name]]);
                } else {
                    item.setValue(data[item.name]);
                }
            }
        }
    },
    setReadOnly: function (readOnly) {
        var me = this;
        for (var i = 0; i < me.items.items.length; i++) {
            me.items.items[i].setReadOnly(readOnly);
        }
    },
    initComponent: function () {
        var me = this;
        var DspagetemplateconfigStore = Ext.create('CGP.compose.dspagetemplateconfig.store.Dspagetemplateconfig');
        me.items = [
            {
                name: 'clazz',
                xtype: 'combo',
                editable: false,
                width: 500,
                value: 'com.qpp.page.page.config.template.FixedTemplateConfig',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'display'],
                    data: [{
                        value: 'com.qpp.page.page.config.template.FixedTemplateConfig',
                        display: '固定模板配置'
                    }, {
                        value: 'com.qpp.page.page.config.template.PreprocessTemplateConfig',
                        display: '预处理模板配置'
                    }]
                }),
                displayField: 'display',
                valueField: 'value',
                fieldLabel: '模板配置类型',
                itemId: 'clazz',
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var container = combo.ownerCt;
                        var location = container.getComponent('location');
                        var pageTemplateId = container.getComponent('pageTemplateId');
                        var params = container.getComponent('params');
                        var type = container.getComponent('type');
                        var placeHolderConfig = container.getComponent('placeHolderConfig');
                        if (newValue == 'com.qpp.page.page.config.template.FixedTemplateConfig') {
                            location.show();
                            location.setDisabled(false);
                            pageTemplateId.hide();
                            pageTemplateId.setDisabled(true);
                            params.hide();
                            params.setDisabled(true);
                        } else {
                            location.hide();
                            location.setDisabled(true);
                            pageTemplateId.show();
                            pageTemplateId.setDisabled(false);
                            params.show();
                            params.setDisabled(false);
                            params._grid.getView().refresh();
                        }

                        if (type.getValue() == 'SVG' && newValue == 'com.qpp.page.page.config.template.PreprocessTemplateConfig') {
                            placeHolderConfig.show();
                            placeHolderConfig.setDisabled(false);
                        } else {
                            placeHolderConfig.hide();
                            placeHolderConfig.setDisabled(true);
                        }

                    }
                },
                tipInfo: JSTransformHtml('')
            },
            {
                name: 'type',
                xtype: 'combo',
                editable: false,
                width: 500,
                value: 'PDF',
                store: Ext.create('Ext.data.Store', {
                    fields: ['value', 'display'],
                    data: [{
                        value: 'SVG',
                        display: 'SVG'
                    }, {
                        value: 'PDF',
                        display: 'PDF'
                    }]
                }),
                displayField: 'display',
                valueField: 'value',
                fieldLabel: '模板文件类型',
                itemId: 'type',
                listeners: {
                    change: function (combo, newValue, oldValue) {
                        var container = combo.ownerCt;
                        var clazz = container.getComponent('clazz');
                        var placeHolderConfig = container.getComponent('placeHolderConfig');
                        if (newValue == 'SVG' && clazz.getValue() == 'com.qpp.page.page.config.template.PreprocessTemplateConfig') {
                            placeHolderConfig.show();
                            placeHolderConfig.setDisabled(false);
                        } else {
                            placeHolderConfig.hide();
                            placeHolderConfig.setDisabled(true);
                        }
                    }
                }
            },
            {
                xtype: 'uxfieldcontainer',
                name: 'placeHolderConfig',
                fieldLabel: i18n.getKey('占位符配置'),
                itemId: 'placeHolderConfig',
                layout: 'vbox',
                hidden: true,
                disabled: true,
                combineErrors: false,
                labelAlign: 'top',
                defaults: {
                    margin: '10 0 10 50',
                    allowBlank: false,
                    width: 450,
                    msgTarget: 'side'

                },
                width: 530,
                getValue: function () {
                    var me = this;
                    return {
                        id: me.getComponent('id').getValue(),
                        rotate: me.getComponent('rotate').getValue()
                    }
                },
                setValue: function (data) {
                    var me = this;
                    if (data) {
                        var id = me.getComponent('id');
                        var rotate = me.getComponent('rotate');
                        id.setValue(data['id']);
                        rotate.setValue(data['rotate']);
                    }
                },
                items: [
                    {
                        xtype: 'textfield',
                        name: 'id',
                        fieldLabel: i18n.getKey('占位符Id'),
                        itemId: 'id',
                        tipInfo: JSTransformHtml(JSCreateListDom(['PC配置生成的数据会放到该配置指定的占位符中'])),
                        allowBlank: false
                    }, {
                        xtype: 'numberfield',
                        name: 'rotate',
                        itemId: 'rotate',
                        fieldLabel: i18n.getKey('旋转角度'),
                        allowBlank: false
                    }
                ]
            },
            {
                name: 'location',
                xtype: 'templatefield',
                editable: false,
                hidden: false,
                disabled: false,
                allowBlank: false,
                width: 500,
                fieldLabel: '模板文件',
                itemId: 'location',
                url: composingPath + 'api/templates/upload?type=',
                useType: 'PAGE',
                allowFileType: ['.svg', '.pdf'],
                downloadUrl: adminPath.split('cgp-rest')[0] + 'file/static/composingv2/template/page/'
            },
            {
                name: 'pageTemplateId',
                xtype: 'gridcombo',
                itemId: 'pageTemplateId',
                hidden: true,
                disabled: true,
                allowBlank: false,
                fieldLabel: i18n.getKey('远程模板ID'),
                multiSelect: false,
                displayField: 'displayName',
                valueField: '_id',
                store: DspagetemplateconfigStore,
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
                    store: DspagetemplateconfigStore,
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
                        store: DspagetemplateconfigStore,
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        emptyMsg: i18n.getKey('noData')
                    })
                }
            },
            {
                name: 'params',
                hidden: true,
                disabled: true,
                xtype: 'gridfieldwithcrud',
                fieldLabel: '请求参数',
                itemId: 'params',
                width: 500,
                minHeight: 100,
                msgTarget: 'none',
                allowBlank: false,
                gridConfig: {
                    renderTo: JSGetUUID(),
                    autoScroll: true,
                    minHeight: 100,
                    maxHeight: 200,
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
                formItems: [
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
                ],
            }
        ];
        me.callParent();
    }
})
