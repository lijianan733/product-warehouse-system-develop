/**
 * @author xiu
 * @date 2025/2/11
 */
Ext.define('CGP.verifypdf.view.TwoPanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.twoPanel',
    title: i18n.getKey('校验FDP'),
    layout: 'fit',
    count: 1,
    getUpLoadTypeResult: function () {
        var me = this,
            form = me.getComponent('form'),
            toolbar = me.getDockedItems('toolbar[dock="top"]')[0],
            conditionType = toolbar.getComponent('conditionType'),
            {isLocalUpload} = conditionType.getValue(),
            getCompName = isLocalUpload ? 'localFile' : 'severFile',
            comp = form.getComponent(getCompName),
            fileValue = comp.getValue();

        return {
            isValid: comp.isValid(),
            isLocalUpload: isLocalUpload,
            fileValue: fileValue
        };
    },
    extractFileNames: function (fileString) {
        // 使用正则表达式匹配文件名
        const fileNames = fileString.match(/[^\\\/]+\.pdf/g);
        return fileNames || []; // 如果没有匹配，返回空数组
    },
    // 重新计算测试结果排序 时效性倒序分组功能
    getInvertedSortData: function () {
        var me = this,
            form = me.getComponent('form'),
            test_result = form.getComponent('test_result'),
            test_result_breakpoint = test_result.getComponent('test_result_breakpoint');

        test_result_breakpoint.store.proxy.data.forEach(item => {
            item['count'] = ++item['count']
        })
        test_result_breakpoint.store.load();
        console.log(test_result_breakpoint.store.proxy.data)
    },
    setTestResult: function (data, fileValue) {
        var me = this,
            {isLocalUpload} = me.getUpLoadTypeResult(),
            form = me.getComponent('form'),
            test_result = form.getComponent('test_result'),
            test_result_breakpoint = test_result.getComponent('test_result_breakpoint'),
            result = fileValue.map(itemName => {
                var result = {
                    isError: false,
                    count: me.count,
                    fileName: itemName,
                    isLocalUpload: isLocalUpload,
                };
                data.forEach(item => {
                    var {fileName} = item;
                    if (fileName === itemName) {
                        item['isError'] = true;
                        item['count'] = me.count;
                        item['isLocalUpload'] = isLocalUpload;
                        result = item;
                    }
                })

                return result;
            })

        me.count++;
        test_result_breakpoint.store.proxy.data = Ext.Array.merge(test_result_breakpoint.store.proxy.data, result);
        test_result_breakpoint.store.load();
        // me.getInvertedSortData();
    },
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.verifypdf.controller.Controller')

        me.tbar = [
            {
                xtype: 'button',
                text: i18n.getKey('校验FDP'),
                tooltip: '校验FDP',
                iconCls: 'icon_test',
                margin: '0 10 0 50',
                handler: function (btn) {
                    var {isLocalUpload, fileValue, isValid} = me.getUpLoadTypeResult(),
                        form = me.getComponent('form'),
                        suffixUrl = isLocalUpload ? 'pdfFile/validateBeforeUpload' : 'pdfFile/validate',
                        url = imageServer + suffixUrl;

                    if (isValid) {
                        if (isLocalUpload) {
                            form.submit({
                                url: url, // 处理上传的服务器端脚本
                                waitMsg: '正在上传...',
                                success: function (fp, o) {
                                    var result = o.response;
                                    me.setTestResult(result, me.extractFileNames(fileValue));
                                    Ext.Msg.alert('提示', '文件校验完成!');
                                },
                                failure: function (fp, o) {
                                    Ext.Msg.alert('提示', '文件校验失败!');
                                }
                            });
                        } else {
                            controller.asyncEditQuery(url, fileValue, false, function (require, success, response) {
                                var responseMessage = Ext.JSON.decode(response.responseText);
                                me.setTestResult(responseMessage, fileValue);
                            }, '文件校验完成!', {timeout: 600000})
                        }
                    }
                }
            },
            {
                xtype: 'button',
                text: i18n.getKey('refresh'),
                iconCls: 'icon_refresh',
                margin: '0 10 0 10',
                handler: function (btn) {
                    location.reload();
                }
            },
            {
                xtype: 'radiogroup',
                width: 400,
                itemId: 'conditionType',
                fieldLabel: i18n.getKey('上传方式'),
                allowBlank: false,
                margin: '0 0 0 20',
                items: [
                    {
                        boxLabel: '本地文件',
                        name: 'isLocalUpload',
                        inputValue: true,
                        checked: true
                    },
                    {
                        boxLabel: '服务器文件',
                        name: 'isLocalUpload',
                        inputValue: false,
                    },
                ],
                listeners: {
                    change: function (comp, value) {
                        var form = me.getComponent('form'),
                            {isLocalUpload} = value,
                            compGather = [
                                {
                                    compName: 'localFile',
                                    visible: isLocalUpload,
                                    disabled: !isLocalUpload,
                                },
                                {
                                    compName: 'severFile',
                                    visible: !isLocalUpload,
                                    disabled: isLocalUpload,
                                },
                            ];

                        compGather.forEach(item => {
                            var {compName, visible, disabled} = item,
                                comp = form.getComponent(compName);

                            comp.setVisible(visible);
                            comp.setDisabled(disabled);
                        })
                    }
                }
            },
        ]

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                defaults: {
                    margin: '10 25 5 60',
                    labelWidth: 120,
                    allowBlank: false,
                },
                items: [
                    {
                        xtype: 'uxfilefield',
                        name: 'files',
                        itemId: 'localFile',
                        width: 600,
                        allowBlank: false,
                        autoScroll: true,
                        enableKeyEvents: true,
                        buttonText: i18n.getKey('choice'),
                        fieldLabel: i18n.getKey('本地文件上传'),
                        getButtonMarginProp: function () {
                            return 'margin-bottom:';
                        },
                        // 重写supporMultFn方法 限制仅选择PDF
                        supporMultFn: function (field) {
                            var typeArray = ["application/x-shockwave-flasse",
                                "image/*", "flv-application/octet-stream"];
                            var fileDom = field.getEl().down('input[type=file]');
                            fileDom.dom.setAttribute("multiple", "multiple");
                            fileDom.dom.setAttribute("accept", ".pdf");
                            if (!Ext.isEmpty(this.onlyImage) && this.onlyImage == true) {
                                fileDom.dom.setAttribute("accept", typeArray.join(","));
                            }
                            if (!Ext.isEmpty(this.uploadFolder) && this.uploadFolder == true) {
                                fileDom.dom.setAttribute('webkitdirectory', 'webkitdirectory');
                            }
                        },
                        listeners: {
                            change: function (data, value) {
                                var fileDom = data.getEl().down('input[type=file]');
                                var files = fileDom.dom.files;
                                var fileHeight = '30';
                                if (files.length > 1) {
                                    fileHeight = files.length * 30;
                                    data.setHeight(fileHeight);
                                } else {
                                    data.setHeight(fileHeight);
                                }
                            }
                        },
                    },
                    {
                        xtype: 'arraydatafield',
                        itemId: 'severFile',
                        name: 'severFile',
                        width: 600,
                        height: 150,
                        hidden: true,
                        disabled: true,
                        fieldLabel: i18n.getKey('服务器文件上传'),
                        optionalData: [],
                        resultType: 'Array',
                        panelConfig: {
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
                                            iconCls: 'icon_add',
                                            width: 60,
                                            margin: '5 0 0 5',
                                            text: i18n.getKey('add'),
                                            handler: function (btn) {
                                                var tools = btn.ownerCt.ownerCt.ownerCt;
                                                controller.createWindow(tools);
                                            }
                                        }
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        xtype: 'uxfieldset',
                        title: JSCreateFont('green', true, 'PDF校验结果', 15),
                        border: '1 0 0 0 ',
                        margin: '20 25 25 25',
                        itemId: 'test_result',
                        name: 'test_result',
                        collapsible: true,
                        autoScroll: false,
                        width: '100%',
                        minHeight: 550,
                        layout: 'vbox',
                        legendItemConfig: {
                            disabledBtn: {
                                hidden: true,
                                disabled: true,
                                isUsable: true,//初始化时，是否是禁用
                            },
                            deleteBtn: {
                                hidden: false,
                                disabled: false,
                                componentCls: false,
                                iconCls: 'icon_clear',
                                margin: '10 5 5 5',
                                tooltip: '清空',
                                itemId: 'refresh',
                                ui: 'default-toolbar-small',
                                text: i18n.getKey('清空'),
                                handler: function (btn) {
                                    var test_result = btn.ownerCt.ownerCt,
                                        test_result_breakpoint = test_result.getComponent('test_result_breakpoint');

                                    Ext.Msg.confirm('提示', '是否清空结果记录?', function (selector) {
                                        if (selector === 'yes') {
                                            me.count = 1;
                                            test_result_breakpoint.store.proxy.data = [];
                                            test_result_breakpoint.store.load();
                                        }
                                    })
                                }
                            },
                        },
                        limitationRecordCount: 0,
                        breakpointRecordCount: 0,
                        defaults: {
                            allowBlank: false,
                            margin: '5 25 5 25',
                            width: 1000,
                            maxHeight: 500,
                            minHeight: 50,
                            autoScroll: true,
                        },
                        items: [
                            {
                                xtype: 'grid',
                                name: 'test_result_breakpoint',
                                itemId: 'test_result_breakpoint',
                                store: {
                                    fields: [
                                        {
                                            name: 'fileName',
                                            type: 'string'
                                        },
                                        {
                                            name: 'type',
                                            type: 'string'
                                        },
                                        {
                                            name: 'count',
                                            type: 'number'
                                        },
                                        {
                                            name: 'message',
                                            type: 'string'
                                        },
                                        {
                                            name: 'isLocalUpload',
                                            type: 'boolean'
                                        },
                                        {
                                            name: 'isError',
                                            type: 'boolean'
                                        },
                                        {
                                            name: 'labelText',
                                            type: 'string',
                                            convert: function (value, record) {
                                                var isLocalUpload = record.get('isLocalUpload'),
                                                    count = record.get('count'),
                                                    fileName = record.get('fileName'),
                                                    localType = isLocalUpload ? '本地' : '服务器',
                                                    newValue = `第${count}次测试记录`
                                                return `${newValue} ${JSCreateFont('green', true, `(${localType})`)}`;
                                            }
                                        },
                                    ],
                                    groupField: 'labelText',
                                    data: [],
                                    /*sorters: [
                                        {
                                            property: 'count',
                                            direction: 'ASC'
                                        }
                                    ],*/
                                },
                                features: [
                                    {
                                        ftype: 'grouping',
                                        groupByText: '用本字段分组',
                                        showGroupsText: '显示分组',
                                        groupHeaderTpl: '{name}',
                                        startCollapsed: true,
                                    }
                                ],
                                menuItem: [],
                                maxHeight: 500,
                                columns: [
                                    {
                                        xtype: 'rownumberer',
                                        autoSizeColumn: false,
                                        itemId: 'rownumberer',
                                        width: 45,
                                        resizable: true,
                                        menuDisabled: true,
                                        tdCls: 'vertical-middle'
                                    },
                                    {
                                        xtype: 'componentcolumn',
                                        text: i18n.getKey('文件名称'),
                                        width: 250,
                                        dataIndex: 'fileName',
                                        renderer: function (value, metadata, record) {
                                            metadata.tdAttr = 'data-qtip="' + value + '"';
                                            var isError = record.get('isError');

                                            return {
                                                xtype: 'fieldcontainer',
                                                layout: 'hbox',
                                                items: [
                                                    {
                                                        xtype: 'button',
                                                        componentCls: "btnOnlyIcon",
                                                        hidden: !isError,
                                                        disabled: true,
                                                        tooltip: '文件未通过验证',
                                                        iconCls: 'icon_cancel', //your iconCls here
                                                    },
                                                    {
                                                        xtype: 'button',
                                                        componentCls: "btnOnlyIcon",
                                                        hidden: isError,
                                                        disabled: true,
                                                        tooltip: '文件已通过验证',
                                                        iconCls: 'icon_agree', //your iconCls here
                                                    },
                                                    {
                                                        xtype: 'displayfield',
                                                        value: value
                                                    },
                                                ]
                                            }
                                        }
                                    },
                                    {
                                        sortable: false,
                                        dataIndex: 'type',
                                        width: 250,
                                        text: i18n.getKey('错误类型'),
                                        renderer: function (value, metadata, record) {
                                            if (value) {
                                                var typeGather = {
                                                    NOT_PDF: '不是PDF文档',
                                                    FILE_NOT_FOUND: '未找到文件',
                                                    INVALID_STANDARD: 'PDF文档不符合标准',
                                                    CONTAINS_XSS: 'PDF文档内包含XSS关键字,有安全风险',
                                                    UNKNOWN_ERROR: '未知错误',
                                                };
                                                metadata.tdAttr = 'data-qtip="' + typeGather[value] + '"';
                                                return JSAutoWordWrapStr(typeGather[value]);
                                            }
                                        }
                                    },
                                    {
                                        sortable: false,
                                        dataIndex: 'message',
                                        flex: 1,
                                        text: i18n.getKey('错误信息'),
                                        renderer: function (value, metadata, record) {
                                            metadata.tdAttr = 'data-qtip="' + value + '"';
                                            return JSAutoWordWrapStr(value);
                                        }
                                    }
                                ],
                            }
                        ],
                    },
                ]
            }
        ];
        me.callParent();
    },
    getValue: function () {
        var me = this,
            form = me.getComponent('form');
        return form.getValue();
    },
    setValue: function (data) {
        var me = this,
            form = me.getComponent('form');
        form.setValue(data);
    }
})