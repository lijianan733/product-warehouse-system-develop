/**
 * Created by nan on 2019/6/11.
 */
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.ValueExComponentColumn',
    'CGP.compose.pageconfig.view.TemplateConfigFieldSet',
    'CGP.compose.pageconfig.view.PCConfigFieldSet'
]);
Ext.onReady(function () {
    var store = Ext.create('CGP.compose.pageconfig.store.PageConfigStore', {});
    var controller = Ext.create('CGP.compose.pageconfig.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('pageConfig'),
        block: 'compose/pageconfig',
        editPage: 'edit.html',
        listeners: {
            afterload: function (p) {
                controller.addCopyButton(p);
            }
        },
        tbarCfg: {
            btnCreate: {
                text: i18n.getKey('add'),
                handler: function (view) {
                    JSOpen({
                        id: 'pageconfig_edit',
                        url: path + 'partials/compose/pageconfig/edit.html',
                        title: i18n.getKey('create') + i18n.getKey('pageConfig'),
                        refresh: true
                    })
                }
            }
        },
        gridCfg: {
            store: store,
            selType: 'checkboxmodel',
            frame: false,
            columnDefaults: {
                autoSizeColumn: true,
                tdCls: 'vertical-middle',
                width: 200
            },
            columns: [
                {
                    text: i18n.getKey('id'),
                    dataIndex: '_id',
                    itemId: 'id',
                    width: 100
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    itemId: 'name',
                    width: 200
                },
                {
                    text: 'page输出格式',
                    dataIndex: 'format',
                    itemId: 'format',
                    width: 120
                },
                {
                    text: '上下文',
                    dataIndex: 'context',
                    itemId: 'context',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看上下文"';
                        if (Ext.isObject(value)) {
                            value = value._id;
                        }
                        if (value) {
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>' + value + '</a>',
                                listeners: {
                                    render: function (display) {
                                        var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                        var ela = Ext.fly(a); //获取到a元素的element封装对象
                                        ela.on("click", function () {
                                            var controller = Ext.create('CGP.compose.pageconfigrttype.controller.Controller');
                                            controller.showRtTypeHierarchy(value);
                                        });
                                    }
                                }
                            };
                        }
                    }
                },
                {
                    text: i18n.getKey('template') + i18n.getKey('config'),
                    dataIndex: 'templateConfig',
                    itemId: 'templateConfig',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + i18n.getKey('template') + i18n.getKey('config');
                        if (Ext.isEmpty(value) || Ext.Object.isEmpty(value)) {
                            return null;
                        }
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" style="color: blue" )>' + i18n.getKey('check') + i18n.getKey('template') + i18n.getKey('config') + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0];//获取到该html元素下的a元素
                                    var ela = Ext.fly(a);//获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        var win = Ext.create("Ext.window.Window", {
                                            modal: true,
                                            constrain: true,
                                            layout: 'fit',
                                            title: i18n.getKey('template') + i18n.getKey('config'),
                                            items: [
                                                {
                                                    xtype: 'templateconfigfieldset',
                                                    fieldLabel: false,
                                                    margin: '20 20 30 20',
                                                    itemId: 'templateConfigFieldSet',
                                                    border: false,
                                                    listeners: {
                                                        afterrender: function (fieldSet) {
                                                            fieldSet.setValue(value);
                                                            fieldSet.setReadOnly(true);
                                                        }
                                                    }
                                                }
                                            ]
                                        });
                                        win.show();
                                    });
                                }
                            }
                        };
                    }
                },
                {
                    text: i18n.getKey('PC配置'),
                    dataIndex: 'pagePCGenerateConfig',
                    itemId: 'pagePCGenerateConfig',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata) {
                        metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + 'PC配置';
                        if (Ext.isEmpty(value) || Ext.Object.isEmpty(value)) {
                            return null;
                        }
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" style="color: blue" )>' + i18n.getKey('check') + 'PC配置' + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0];//获取到该html元素下的a元素
                                    var ela = Ext.fly(a);//获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        var win = Ext.create("Ext.window.Window", {
                                            modal: true,
                                            layout: 'fit',
                                            title: 'PC配置',
                                            items: [
                                                {
                                                    xtype: 'pcconfigfieldset',
                                                    fieldLabel: false,
                                                    margin: '20 20 30 20',
                                                    itemId: 'PCConfigFieldSet',
                                                    border: false,
                                                    listeners: {
                                                        afterrender: function (fieldSet) {
                                                            fieldSet.setValue(value);
                                                            fieldSet.setReadOnly(true);
                                                        }
                                                    }
                                                }
                                            ]
                                        });
                                        win.show();
                                    });
                                }
                            }
                        };
                    }
                },
                {
                    text: '镂空配置',
                    dataIndex: 'hollowConfigs',
                    itemId: 'hollowConfigs',
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + 'hollowConfigs';
                        if (Ext.isEmpty(value) || Ext.Object.isEmpty(value)) {
                            return null;
                        }
                        var valueString = JSON.stringify(value, null, "\t");
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" style="color: blue" )>' + i18n.getKey('check') + 'hollowConfigs' + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0];//获取到该html元素下的a元素
                                    var ela = Ext.fly(a);//获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        var win = Ext.create("Ext.window.Window", {
                                            id: "displayObjectConstraints",
                                            modal: true,
                                            layout: 'fit',
                                            title: 'displayObjectConstraints',
                                            items: [
                                                {
                                                    xtype: 'textarea',
                                                    fieldLabel: false,
                                                    width: 600,
                                                    height: 400,
                                                    value: valueString
                                                }
                                            ]
                                        });
                                        win.show();
                                    });
                                }
                            }
                        };
                    }
                },
                {
                    text: '额外变量配置',
                    dataIndex: 'runtimeVariable',
                    itemId: 'runtimeVariable',
                    xtype: 'componentcolumn',
                    flex: 1,
                    minWidth: 200,
                    renderer: function (value, metadata, record) {
                        if (Ext.isEmpty(value) || Ext.Object.isEmpty(value)) {
                            return null;
                        }
                        metadata.tdAttr = 'data-qtip=' + i18n.getKey('check') + 'pageRuntimeContext';
                        var valueString = JSON.stringify(value, null, "\t");
                        return {
                            xtype: 'displayfield',
                            value: '<a href="#" style="color: blue" )>' + i18n.getKey('check') + 'pageRuntimeContext' + '</a>',
                            listeners: {
                                render: function (display) {
                                    var a = display.el.dom.getElementsByTagName('a')[0];//获取到该html元素下的a元素
                                    var ela = Ext.fly(a);//获取到a元素的element封装对象
                                    ela.on("click", function () {
                                        var win = Ext.create("Ext.window.Window", {
                                            id: "pageRuntimeContext",
                                            modal: true,
                                            layout: 'fit',
                                            title: 'pageRuntimeContext',
                                            items: [
                                                {
                                                    xtype: 'textarea',
                                                    fieldLabel: false,
                                                    width: 600,
                                                    height: 400,
                                                    value: valueString
                                                }
                                            ]
                                        });
                                        win.show();
                                    });
                                }
                            }
                        };
                    }
                }
            ]
        },
        // 搜索框
        filterCfg: {
            layout: {
                type: 'table',
                columns: 4
            },
            items: [
                {
                    name: '_id',
                    xtype: 'numberfield',
                    fieldLabel: i18n.getKey('id'),
                    itemId: 'id',
                    hideTrigger: true,
                    isLike: false
                },
                {
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name',
                    isLike: false
                },
                {
                    name: 'format',
                    xtype: 'combo',
                    editable: false,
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
                    fieldLabel: i18n.getKey('page输出格式'),
                    itemId: 'format'
                }
            ]
        }
    });
})
