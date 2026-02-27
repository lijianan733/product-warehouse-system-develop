/**
 * @Description:
 * @author nan
 * @date 2024/7/31
 */
Ext.Loader.syncRequire([
    'CGP.common.field.TemplateUpload',
    'CGP.compose.dsdatasource.view.selectors',
    'CGP.compose.dsurltemplate.view.RequestTemplateGrid',
    'CGP.compose.dsurltemplate.view.variables'
])
Ext.define("CGP.compose.dspagetemplatequickcreate.view.PageFieldset", {
    extend: 'CGP.compose.dspagetemplatequickcreate.view.SupFieldset',
    alias: 'widget.page_fieldset',
    layout: 'auto',
    defaults: {
        flex: 1,
        collapsible: true,
        getErrors: function () {
            return '该配置必须完备';
        },
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'uxfieldset',
                name: 'pageTemplate',
                itemId: 'pageTemplate',
                title: JSCreateFont('green', true, '小版模板', 14),
                defaults: {
                    width: 450,
                },
                items: [
                    {
                        name: 'pageType',
                        xtype: 'textfield',
                        fieldLabel: i18n.getKey('pageType'),
                        itemId: 'pageType',
                        allowBlank: false,
                    },
                    //https://sz-nginx-test1.qppdev.com/cgp-rest/api/dynamicsize/file/download?type=SHEET_TEMPLATE&fileName=DRD008182_V_HP5500_cut.svg
                    {
                        name: 'templateFileName',
                        xtype: 'templatefield',
                        fieldLabel: i18n.getKey('templateFileName'),
                        itemId: 'templateFileName',
                        allowBlank: false,
                        downloadUrl: adminPath + 'api/dynamicsize/file/download?type=PAGE_TEMPLATE&fileName=',
                        url: adminPath + 'api/dynamicsize/file/upload?type=',
                        useType: 'PAGE_TEMPLATE',
                        allowFileType: ['.svg', '.pdf'],
                    },
                    {
                        name: 'description',
                        xtype: 'textarea',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description',
                    },
                ]
            },
            {
                xtype: 'uxfieldset',
                name: 'dataSource',
                itemId: 'dataSource',
                title: JSCreateFont('green', true, '数据源', 14),
                defaults: {
                    width: 450,
                },
                items: [
                    {
                        xtype: 'combobox',
                        name: 'type',
                        editable: false,
                        displayField: 'typeName',
                        valueField: 'value',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'typeName'],
                            data: [
                                {
                                    value: 'ImpactSvg',
                                    typeName: 'ImpactSvg'
                                },
                                {
                                    value: 'ImpactPdf',
                                    typeName: 'ImpactPdf'
                                }
                            ]
                        },
                        fieldLabel: i18n.getKey('type'),
                        itemId: 'type',
                        allowBlank: false
                    },
                    {
                        xtype: 'textareafield',
                        name: 'description',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description',
                    },
                    {
                        xtype: 'selectors',
                        name: 'selectors',
                        width: '100%',
                        gridConfig: {
                            width: null,
                        },
                        fieldLabel: i18n.getKey('selectors'),
                        itemId: 'selectors'
                    }
                ]
            },
            {
                xtype: 'uxfieldset',
                name: 'urlTemplate',
                itemId: 'urlTemplate',
                title: JSCreateFont('green', true, '请求参数配置', 14),
                defaults: {
                    width: 450,
                },
                items: [
                    {
                        name: 'type',
                        xtype: 'combobox',
                        editable: false,
                        displayField: 'typeName',
                        valueField: 'value',
                        store: {
                            xtype: 'store',
                            fields: ['value', 'typeName'],
                            data: [
                                {
                                    value: 'ImpactSvg',
                                    typeName: 'ImpactSvg'
                                },
                                {
                                    value: 'ImpactPdf',
                                    typeName: 'ImpactPdf'
                                }
                            ]
                        },
                        fieldLabel: i18n.getKey('type'),
                        itemId: 'type',
                        allowBlank: false
                    },
                    {
                        xtype: 'requestgridcomb',
                        name: "requestTemplateId",
                        fieldLabel: i18n.getKey('requestTemplateId'),
                        itemId: 'requestTemplateId',
                        displayField: '_id',
                        valueField: '_id',
                        editable: false,
                        store: Ext.create("CGP.compose.dsrequesttemplate.store.RequestTemplate", {
                            storeId: 'requestStore'
                        }),
                        matchFieldWidth: false,
                        listeners: {
                            change: function (field, newValue, oldValue) {
                                console.log(arguments)
                                var data = field.getArrayValue();
                                var variables = field.ownerCt.getComponent('variables');
                                if (!Ext.Object.isEmpty(oldValue)) {
                                    //已经有数据了，再进行修改,更新variables的数据
                                    //获取到参数列表
                                    var bodyTemplate = data.bodyTemplate;
                                    // 示例字符串
                                    var regex = /(?<=\$\{)(.*?)(?=\})/g;
                                    var iterator = bodyTemplate.matchAll(regex);
                                    var matches = Array.from(iterator, match => match[0]);
                                    var currentData = variables._grid.store.proxy.data;
                                    var newArr = [];
                                    matches.map(function (item) {
                                        item = item.replace('?c', '');
                                        var config = {
                                            name: item
                                        };
                                        currentData.map(function (item2) {
                                            if (item2.name == item) {
                                                config = item2;
                                            }
                                        });
                                        newArr.push(config);
                                    });
                                    variables._grid.store.proxy.data = newArr;
                                    variables._grid.store.load();
                                    console.log(matches);
                                    Ext.Msg.alert('提示', '修改该项以后，需注意是否需要修改请求参数配置');
                                }
                            }
                        }
                    },
                    {
                        xtype: 'textareafield',
                        name: 'description',
                        fieldLabel: i18n.getKey('description'),
                        itemId: 'description',
                    },
                    {
                        xtype: 'request_param',
                        width: '100%',
                        height: null,
                        name: 'variables',
                        fieldLabel: i18n.getKey('请求参数'),
                        itemId: 'variables',
                    },
                ]
            }
        ];
        me.callParent();
    }
})
