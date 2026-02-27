/**
 * Created by nan on 2020/6/23.
 */
Ext.onReady(function () {
    var controller = Ext.create('CGP.compose.jobconfig.controller.Controller');
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('jobConfig'),
        block: 'compose/jobconfig',
        editPage: 'edit.html',
        listeners: {
            afterload: function (p) {
                controller.addCopyButton(p);
            }
        },
        gridCfg: {
            //store.js
            //gridText:{deleteConfirm: 'the associated distribute and impression were deleted，Confirm to delete?'},
            store: Ext.create("CGP.compose.jobconfig.store.JobConfigStore", {}),
            frame: false,
            columnDefaults: {
                tdCls: 'vertical-middle',
                autoSizeColumn: true,
                sortable: false,
                width: 200
            },
            hiddenButtons: ['delete', 'read', 'clear', 'sepQuery'],
            columns: [
                {
                    text: i18n.getKey('id'),
                    width: 90,
                    dataIndex: '_id',
                    itemId: 'id'
                },
                {
                    sortable: false,
                    text: i18n.getKey('operation'),
                    width: 100,
                    autoSizeColumn: false,
                    xtype: 'componentcolumn',
                    renderer: function (value, metadata, record, row, col, store) {
                        var clazz = record.get('clazz');
                        return {
                            xtype: 'toolbar',
                            layout: 'column',
                            style: 'padding:0',
                            default: {
                                width: 100
                            },
                            items: [
                                {
                                    text: i18n.getKey('options'),
                                    width: '100%',
                                    flex: 1,
                                    disabled: clazz != 'com.qpp.job.domain.config.SingleJobConfig',
                                    menu: {
                                        xtype: 'menu',
                                        items: [
                                            {
                                                text: i18n.getKey('大版配置'),
                                                hidden: clazz != 'com.qpp.job.domain.config.SingleJobConfig',
                                                handler: function () {
                                                    JSOpen({
                                                        id: 'jobImpressionConfig',
                                                        url: path + 'partials/compose/jobconfig/jobimpressionconfig/edit.html?jobConfigId=' + record.get('_id'),
                                                        title: i18n.getKey(`大版配置(JobConfigId:${record.get('_id')})`),
                                                        refresh: true
                                                    })

                                                }
                                            },
                                            {
                                                text: i18n.getKey('分发') + i18n.getKey('config'),
                                                hidden: clazz != 'com.qpp.job.domain.config.SingleJobConfig',
                                                handler: function () {
                                                    JSOpen({
                                                        id: 'impressionDistributeConfig',
                                                        url: path + 'partials/compose/jobconfig/impressiondistributeconfig/main.html?jobConfigId=' + record.get('_id'),
                                                        title: i18n.getKey('manager') + i18n.getKey('分发') + i18n.getKey('config') + `(JobConfigId:${record.get('_id')})`,
                                                        refresh: true
                                                    })

                                                }
                                            }
                                        ]
                                    }
                                }
                            ]
                        };
                    }
                },
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    itemId: 'name'
                },
                {
                    text: i18n.getKey('description'),
                    dataIndex: 'description',
                    width: 160,
                    itemId: 'description'
                },
                {
                    text: i18n.getKey('type'),
                    dataIndex: 'clazz',
                    width: 120,
                    itemId: 'clazz',
                    renderer: function (value, medate, record) {
                        if (value == 'com.qpp.job.domain.config.SingleJobConfig') {
                            return 'SingleJobConfig'
                        } else {
                            return 'CompositeJobConfig'

                        }
                    }
                },

                {
                    text: i18n.getKey('jobType'),
                    dataIndex: 'jobType',
                    itemId: 'jobType',
                    width: 80,
                    renderer: function (value, mate, record) {
                        return value;
                    }
                },
                {//为false时，不需要配置启动时间

                    text: i18n.getKey('是否混排'),
                    dataIndex: 'isMixed',
                    itemId: 'isMixed',
                    width: 80
                },
                {
                    text: i18n.getKey('混排范围'),
                    dataIndex: 'mixableScope',
                    itemId: 'mixableScope',
                    width: 120,
                    renderer: function (value,) {
                        if (value == 'CROSS_ORDER') {
                            return '跨订单混排'
                        } else if (value == 'WITHIN_ORDER') {
                            return '订单内混排'
                        }
                    }
                },
                {
                    text: i18n.getKey('启动时间'),
                    dataIndex: 'jobLaunchTrigger',
                    itemId: 'jobLaunchTrigger',
                    renderer: function (value, mate, record) {
                        var result = '';
                        if (value) {
                            if (value.clazz == 'com.qpp.job.domain.config.launch.FixLaunchTrigger') {
                                result = '类型：定时启动<br>';
                                result += 'cronExpression :' + value.cronExpression;
                            } else if (value.clazz == 'com.qpp.job.domain.config.launch.DelayLaunchTrigger') {
                                result = '类型：延时启动<br>';
                                result += '时间(s) :' + value.seconds;
                            } else if (value.clazz == 'com.qpp.job.domain.config.launch.OrderLaunchTrigger') {
                                result = '类型：整个订单完成后启动<br>';
                            } else {
                                result = '类型：立即启动<br>';
                            }
                        }
                        return result;
                    }
                },
                {
                    text: i18n.getKey('page分组规则'),
                    dataIndex: 'pageGroupConfig',
                    itemId: 'pageGroupConfig',
                    xtype: 'componentcolumn',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        if (value) {
                            if (value.clazz == 'com.qpp.job.domain.config.page.SameOrderGroupConfig') {
                                return '按同一订单分组'
                            } else if (value.clazz == 'com.qpp.job.domain.config.page.SameOrderItemGroupConfig') {
                                return '按同一订单项分组'
                            } else if (value.clazz == 'com.qpp.job.domain.config.page.KeyExpressionPageGroupConfig') {
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>查看</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                controller.checkDiyExpression(value.key);
                                            });
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    text: i18n.getKey('page过滤规则'),
                    dataIndex: 'pageFilterConfig',
                    itemId: 'pageFilterConfig',
                    xtype: 'componentcolumn',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        if (value) {
                            if (value.clazz == 'com.qpp.job.domain.config.page.OrderPageFilterConfig') {
                                return '按订单过滤'
                            } else if (value.clazz == 'com.qpp.job.domain.config.page.ExpressionPageFilterConfig') {
                                return {
                                    xtype: 'displayfield',
                                    value: '<a href="#")>查看</a>',
                                    listeners: {
                                        render: function (display) {
                                            var a = display.el.dom.getElementsByTagName('a')[0]; //获取到该html元素下的a元素
                                            var ela = Ext.fly(a); //获取到a元素的element封装对象
                                            ela.on("click", function () {
                                                controller.checkDiyExpression(value.filter);
                                            });
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                {
                    text: '上下文',
                    dataIndex: 'context',
                    itemId: 'context',
                    xtype: 'componentcolumn',
                    width: 80,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="查看上下文"';
                        if (Ext.isObject(value)) {
                            value = value._id;
                        }
                        if (value) {
                            return {
                                xtype: 'displayfield',
                                value: '<a href="#")>查看</a>',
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
                    text: i18n.getKey('SingleJobConfig列表'),
                    dataIndex: 'singleJobConfigs',
                    itemId: 'singleJobConfigs',
                    xtype: 'arraycolumn',
                    tdCls: 'vertical-middle',
                    sortable: false,
                    lineNumber: 3,
                    renderer: function (value, metadata) {
                        return value['_id'];
                    }
                },
                {
                    xtype: 'componentcolumn',
                    text: i18n.getKey('pages'),
                    dataIndex: 'pages',
                    itemId: 'pages',
                    renderer: function (value, metaData, record) {
                        return {
                            xtype: 'key_value_display_view',
                            width: 250,
                            rowCount: 3,
                            colCount: 3,
                            itemSelector: 'a[itemId="viewItem"]',//item的标识选择器跟自定义的组件显示内容的itemId一致
                            initData: value.map(function (item) {
                                return {
                                    value: item,
                                    display: item
                                };
                            }),
                            gridCfg: {
                                columns: [
                                    {
                                        xtype: 'rownumberer'
                                    },
                                    {
                                        xtype: 'atagcolumn',
                                        dataIndex: 'value',
                                        text: i18n.getKey('page'),
                                        flex: 2,
                                        clickHandler: function (value) {
                                            JSOpen({
                                                id: 'pageconfigpage',
                                                url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
                                                title: i18n.getKey('pageConfig'),
                                                refresh: true
                                            });
                                        }
                                    }
                                ]
                            },
                            listeners: {
                                itemclick: function (view, record) {
                                    var value = record.get('value');
                                    console.log(value);
                                    JSOpen({
                                        id: 'pageconfigpage',
                                        url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
                                        title: i18n.getKey('pageConfig'),
                                        refresh: true
                                    });
                                }
                            },
                            getDisplayName: function (data) {
                                var field = Ext.widget('component', {
                                    html: '<a itemId="viewItem" class="atag_display">' + data.value + '</a>',
                                });
                                //使用这个方式创建组件，无法设置事件监听
                                var str = Ext.DomHelper.generateMarkup(field.getRenderTree(), []);
                                return '<td style="vertical-align: baseline;">' + str.join('') + '</td>';
                            }
                        }
                    }
                },
            ]
        },
        filterCfg: {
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
                    id: 'name',
                    name: 'name',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('name'),
                    itemId: 'name'
                },
                {
                    id: 'description',
                    name: 'description',
                    xtype: 'textfield',
                    fieldLabel: i18n.getKey('description'),
                    itemId: 'description'
                },
                {
                    name: 'isMixed',
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('是否混排'),
                    itemId: 'isMixed',
                    editable: false,
                    valueField: 'value',
                    displayField: 'display',
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            {
                                name: 'value',
                                type: 'boolean'
                            },
                            {
                                name: 'display',
                                type: 'string'
                            }
                        ],
                        data: [
                            {
                                value: true,
                                display: 'true'
                            },
                            {
                                value: false,
                                display: 'false'
                            }
                        ]
                    })
                },
                {
                    name: 'jobType',
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('job类型'),
                    itemId: 'jobType',
                    editable: false,
                    displayField: 'display',
                    valueField: 'value',
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            'display', 'value'
                        ],

                        data: [
                            {
                                value: 'CMYK',
                                display: 'CMYK'
                            }, {
                                value: 'DIECUT',
                                display: 'DIECUT'
                            }, {
                                value: 'SCODIX',
                                display: 'SCODIX'
                            }, {
                                value: 'FOIL',
                                display: 'FOIL'
                            }, {
                                value: 'LASER',
                                display: 'LASER'
                            }, {
                                value: 'LED',
                                display: 'LED'
                            }, {
                                value: 'PREVIEW',
                                display: 'PREVIEW'
                            }, {
                                value: 'VIEW',
                                display: 'VIEW'
                            },
                            {
                                value: 'EMBROIDERY',
                                display: 'EMBROIDERY'
                            },
                            {
                                value: 'EMBOSSING',
                                display: 'EMBOSSING'
                            }, {
                                value: 'DEBOSSING',
                                display: 'DEBOSSING'
                            }, {
                                value: 'SPOT_UV',
                                display: 'SPOT_UV'
                            }
                        ]
                    })
                },
                {
                    name: 'clazz',
                    xtype: 'combo',
                    fieldLabel: i18n.getKey('type'),
                    itemId: 'clazz ',
                    editable: false,
                    valueField: 'value',
                    displayField: 'display',
                    isLike: false,
                    store: Ext.create('Ext.data.Store', {
                        fields: [
                            {
                                name: 'value',
                                type: 'string'
                            },
                            {
                                name: 'display',
                                type: 'string'
                            }
                        ],
                        data: [
                            {
                                value: 'com.qpp.job.domain.config.SingleJobConfig',
                                display: 'SingleJobConfig'
                            },
                            {
                                value: 'com.qpp.job.domain.config.CompositeJobConfig',
                                display: 'CompositeJobConfig'
                            }
                        ]
                    })
                }
            ]
        }
    });
});
