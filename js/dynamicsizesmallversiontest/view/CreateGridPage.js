/**
 * @author xiu
 * @date 2024/1/31
 */
Ext.Loader.syncRequire([
])
Ext.define('CGP.dynamicsizesmallversiontest.view.CreateGridPage', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.createGridPage',
    title: i18n.getKey('刀线模板测试工具'),
    autoScroll: true,
    layout: 'fit',
    isDisableSingleTemplate: true,  //是否启用模板名称的单模板验证
    setTestResultTitle: function (type) {
        const me = this,
            form = me.getComponent('form'),
            test_result = form.getComponent('test_result'),
            label = (type === 'limitation_test') ? '极值' : '断点';

        test_result.setTitle(JSCreateFont('green', true, `测试结果(${label})`, 15));
    },
    initComponent: function () {
        var me = this,
            {isDisableSingleTemplate} = me,
            controller = Ext.create('CGP.dynamicsizesmallversiontest.controller.Controller'),
            defaults = Ext.create('CGP.dynamicsizesmallversiontest.defaults.DynamicsizesmallversiontestDefaults'),
            templateStore = Ext.create('CGP.dynamicsizesmallversiontest.store.TemplateStore')

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                layout: 'vbox',
                items: [
                    {
                        xtype: 'uxfieldset',
                        title: JSCreateFont('green', true, '测试输入', 15),
                        border: '1 0 0 0 ',
                        margin: '10 25 5 25',
                        itemId: 'test_input',
                        name: 'test_input',
                        collapsible: true,
                        autoScroll: true,
                        layout: 'auto',
                        width: '100%',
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
                                iconCls: 'icon_save',
                                margin: '10 5 5 5',
                                tooltip: '生成结果',
                                itemId: 'resultBtn',
                                ui: 'default-toolbar-small',
                                text: i18n.getKey('生成结果'),
                                handler: function (btn) {
                                    const uxfieldset = btn.ownerCt.ownerCt,
                                        tools = btn.ownerCt,
                                        form = uxfieldset.ownerCt,
                                        pullInfo = tools.getComponent('pullInfo'),
                                        errorInfo = pullInfo.getComponent('errorInfo'),
                                        templateName = uxfieldset.getComponent('templateName'),
                                        test_result = form.getComponent('test_result'),
                                        fileType = uxfieldset.getComponent('fileType'),
                                        test_model = uxfieldset.getComponent('test_model');

                                    if (form.isValid()) {
                                        const fileTypeValue = fileType.getValue(),
                                            testModelValue = test_model.getValue(),
                                            templateValue = templateName.getValue(),
                                            templateNameArray = Object.keys(templateValue),
                                            modelGather = {
                                                limitation_test: function () {
                                                    // const url = DSServerPath + 'api/templates/' + templateNameArray[0] + '/peak/test',
                                                    const url = DSServerPath + 'api/templates/peak/batch/test',
                                                        limitationTest = uxfieldset.getComponent('limitation_test'),
                                                        limitationTestValue = limitationTest.diyGetValue(),
                                                        reQueryData = {
                                                            "format": fileTypeValue,
                                                            "parameters": limitationTestValue,
                                                            "templateNames": templateNameArray
                                                        }

                                                    controller.asyncEditQuery(url, reQueryData, false, function (require, success, response) {
                                                        if (success) {
                                                            var responseText = Ext.JSON.decode(response.responseText);
                                                            if (responseText.success) {
                                                                var urlV2 = DSServerPath + `api/templates/peak/batch/test/result?batchId=${responseText.data}`;

                                                                pullInfo.isCancelled = false;
                                                                pullInfo.getAsyncTestResult(
                                                                    urlV2,
                                                                    '成功发起请求!',
                                                                    function (isVisible) {
                                                                        btn.setDisabled(isVisible);
                                                                        pullInfo.setVisible(isVisible);
                                                                    },
                                                                    function (results) {
                                                                        test_result.diySetValue(results, reQueryData, 'limitation_test');
                                                                    },
                                                                    function (results) {
                                                                        errorInfo.errorInfo = results;
                                                                        errorInfo.setVisible(true);
                                                                    },
                                                                )
                                                            }
                                                        }
                                                    }, false, true)
                                                },
                                                breakpoint_test: function () {
                                                    const url = DSServerPath + 'api/templates/breakpoint/test/v2',
                                                        breakpointTest = uxfieldset.getComponent('breakpoint_test'),
                                                        breakpointTestValue = breakpointTest.diyGetValue(),
                                                        templateNames = breakpointTest.getTemplateNames(),
                                                        reQueryData = {
                                                            templateNames: templateNames,
                                                            params: {
                                                                format: fileTypeValue,
                                                                parameters: breakpointTestValue,
                                                            }
                                                        }

                                                    controller.asyncEditQuery(url, reQueryData, false, function (require, success, response) {
                                                        if (success) {
                                                            var responseText = Ext.JSON.decode(response.responseText);
                                                            if (responseText.success) {
                                                                test_result.diySetValue(responseText.data, reQueryData, 'breakpoint_test');
                                                            }
                                                        }
                                                    }, '结果生成成功!', true)
                                                }
                                            }

                                        modelGather[testModelValue]();
                                    }
                                }
                            },
                            tipInfoBtn: {
                                xtype: 'createLoadingComp',
                                itemId: 'pullInfo',
                                width: 200,
                            },
                        },
                        defaults: {
                            width: 300,
                            allowBlank: false,
                            margin: '5 25 5 25',
                        },
                        items: [
                            {
                                xtype: 'combo',
                                displayField: 'display',
                                valueField: 'value',
                                editable: false,
                                name: 'test_model',
                                itemId: 'test_model',
                                fieldLabel: i18n.getKey('测试模式'),
                                store: {
                                    fields: ['display', 'value'],
                                    data: [
                                        {
                                            display: '极值测试',
                                            value: 'limitation_test'
                                        },
                                        {
                                            display: '断点测试',
                                            value: 'breakpoint_test'
                                        }
                                    ]
                                },
                                value: 'limitation_test',
                                listeners: {
                                    change: function (combo, newValue, oldValue) {
                                        var uxfieldset = combo.ownerCt,
                                            panel = uxfieldset.ownerCt,
                                            limitation_test = uxfieldset.getComponent('limitation_test'),
                                            breakpoint_test = uxfieldset.getComponent('breakpoint_test'),
                                            breakpointItemsCount = breakpoint_test.getItemsCount(),
                                            templateName = uxfieldset.getComponent('templateName'),
                                            templateNameValue = uxfieldset.getComponent('templateName').getValue(),
                                            test_result = panel.getComponent('test_result'),
                                            test_result_limitation = test_result.getComponent('test_result_limitation'),
                                            test_result_breakpoint = test_result.getComponent('test_result_breakpoint'),
                                            newTemplateNameComp = {
                                                xtype: 'gridcombo',
                                                itemId: 'templateName',
                                                name: 'templateName',
                                                allowBlank: false,
                                                haveReset: true,
                                                isHiddenCheckSelected: false,
                                                fieldLabel: i18n.getKey('模板'),
                                                displayField: 'name',
                                                valueField: 'name',
                                                store: templateStore,
                                                editable: false,
                                                multiSelect: true,
                                                matchFieldWidth: false,
                                                defaultListConfig: {
                                                    multiSelect: false,
                                                    selModel: {
                                                        mode: 'SIMPLE',
                                                        selType: 'checkboxmodel', //显示grid多选框
                                                    },
                                                },
                                                gridCfg: {
                                                    store: templateStore,
                                                    height: 400,
                                                    width: 800,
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
                                                            text: i18n.getKey('_id'),
                                                            width: 120,
                                                            dataIndex: '_id',
                                                        },
                                                        {
                                                            text: i18n.getKey('name'),
                                                            dataIndex: 'name',
                                                            width: 250,
                                                        },
                                                        {
                                                            text: i18n.getKey('description'),
                                                            dataIndex: 'description',
                                                            width: 250,
                                                        },
                                                        {
                                                            text: i18n.getKey('type'),
                                                            dataIndex: 'type',
                                                            flex: 1
                                                        },
                                                    ],
                                                    bbar: Ext.create('Ext.PagingToolbar', {
                                                        store: templateStore,
                                                        displayInfo: true,
                                                    })
                                                },
                                                filterCfg: {
                                                    layout: {
                                                        type: 'column',
                                                        columns: 3
                                                    },
                                                    defaults: {
                                                        margin: 5,
                                                        isLike: false,
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'numberfield',
                                                            fieldLabel: i18n.getKey('id'),
                                                            name: 'id',
                                                            itemId: '_id',
                                                            hideTrigger: true,
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            fieldLabel: i18n.getKey('name'),
                                                            name: 'name',
                                                            itemId: 'name'
                                                        },
                                                        {
                                                            xtype: 'textfield',
                                                            fieldLabel: i18n.getKey('description'),
                                                            name: 'description',
                                                            itemId: 'description'
                                                        },
                                                        {
                                                            xtype: 'combo',
                                                            fieldLabel: i18n.getKey('type'),
                                                            name: 'type',
                                                            itemId: 'type',
                                                            valueField: 'value',
                                                            displayField: 'display',
                                                            editable: false,
                                                            isLike: true,
                                                            store: {
                                                                fields: ['display', 'value'],
                                                                data: [
                                                                    {
                                                                        display: 'COMPOSING',
                                                                        value: 'COMPOSING'
                                                                    },
                                                                    {
                                                                        display: 'CONFIGURATION',
                                                                        value: 'CONFIGURATION'
                                                                    }
                                                                ]
                                                            },
                                                        }
                                                    ]
                                                },
                                                autoCreateTestItem: function (fieldSet, newValue) {
                                                    var parameters = {},
                                                        createItem = [],
                                                        breakpoint_test = fieldSet.getComponent('breakpoint_test'),
                                                        items = breakpoint_test.items.items,
                                                        itemsLength = items.length,
                                                        templateNameValue = Object.values(newValue);

                                                    var templateNameString = '',
                                                        newParameters = [],
                                                        templateNames = [];

                                                    // 合并多选后的模板参数
                                                    templateNameValue.forEach(item => {
                                                        const {parameters, name} = item;
                                                        templateNames.push(name);

                                                        // 合并并去重数组
                                                        newParameters = breakpoint_test.removeDuplicates(Ext.Array.merge(newParameters, parameters));
                                                    })

                                                    for (let i = 0; i < itemsLength; i++) {
                                                        const originalData = items[i].getValue(),
                                                            parameters2 = JSON.parse(JSON.stringify(newParameters));

                                                        parameters2.forEach(item => {
                                                            const {name} = item;
                                                            Object.keys(originalData).forEach(key => {
                                                                if (key === name) {
                                                                    item['defaultValue'] = originalData[key];
                                                                }
                                                            })
                                                        })

                                                        createItem.push({
                                                            title: `${i + 1}`,
                                                            data: parameters2
                                                        })
                                                    }

                                                    templateNameString = breakpoint_test.cutLengthString(templateNames.join(' & '), 40);

                                                    breakpoint_test.removeAll();
                                                    createItem.forEach(item => {
                                                        const {title, data} = item;
                                                        breakpoint_test.setFieldSetItem(breakpoint_test, data, title, templateNameString, templateNames);
                                                    })
                                                },
                                                listeners: {
                                                    change: function (combo, newValue, oldValue) {
                                                        var uxfieldset = combo.ownerCt,
                                                            panel = uxfieldset.ownerCt,
                                                            test_model = uxfieldset.getComponent('test_model'),
                                                            limitation_test = uxfieldset.getComponent('limitation_test'),
                                                            breakpoint_test = uxfieldset.getComponent('breakpoint_test'),
                                                            test_result = panel.getComponent('test_result'),
                                                            test_result_limitation = test_result.getComponent('test_result_limitation'),
                                                            test_result_breakpoint = test_result.getComponent('test_result_breakpoint'),
                                                            compGather = [
                                                                {
                                                                    comp: test_result_limitation,
                                                                    isVisible: true,
                                                                },
                                                                {
                                                                    comp: limitation_test,
                                                                    isVisible: true,
                                                                },
                                                                {
                                                                    comp: test_result_breakpoint,
                                                                    isVisible: false,
                                                                },
                                                                {
                                                                    comp: breakpoint_test,
                                                                    isVisible: false,
                                                                },
                                                            ],
                                                            newValueGather = {
                                                                limitation_test: function () {
                                                                    compGather.forEach(item => {
                                                                        const {comp, isVisible} = item;
                                                                        comp.setVisible(isVisible);
                                                                        comp.setDisabled(!isVisible);
                                                                        breakpoint_test.setDisabled(true);
                                                                        me.setTestResultTitle('limitation_test');
                                                                    })
                                                                },
                                                                breakpoint_test: function () {
                                                                    compGather.forEach(item => {
                                                                        const {comp, isVisible} = item;
                                                                        comp.setVisible(!isVisible);
                                                                        comp.setDisabled(isVisible);
                                                                        limitation_test.setDisabled(true);
                                                                        me.setTestResultTitle('breakpoint_test');
                                                                    })

                                                                    combo.autoCreateTestItem(uxfieldset, newValue);
                                                                }
                                                            },
                                                            model = test_model.getValue(),
                                                            templateName = [],
                                                            result = {}

                                                        Object.keys(newValue).forEach(item => {
                                                            result = newValue[item]['parameters'];
                                                            templateName.push(item);
                                                        })

                                                        limitation_test.diySetValue(result);
                                                        breakpoint_test.modelData = result;
                                                        combo.templateName = templateName;
                                                        newValueGather[model]();
                                                    }
                                                }
                                            },
                                            compGather = [
                                                {
                                                    comp: test_result_limitation,
                                                    isVisible: true,
                                                },
                                                {
                                                    comp: limitation_test,
                                                    isVisible: true,
                                                },
                                                {
                                                    comp: test_result_breakpoint,
                                                    isVisible: false,
                                                },
                                                {
                                                    comp: breakpoint_test,
                                                    isVisible: false,
                                                },
                                            ],
                                            newValueGather = {
                                                limitation_test: function () {
                                                    compGather.forEach(item => {
                                                        const {comp, isVisible} = item;
                                                        comp.setVisible(isVisible);
                                                        comp.setDisabled(!isVisible);
                                                    })

                                                    // 由于从断点到极值是多选向单选的转换  默认取最后一个值
                                                    const templateNameValueArray = Object.values(templateNameValue);
                                                    templateNameValue = templateNameValueArray[templateNameValueArray.length - 1];
                                                },
                                                breakpoint_test: function () {
                                                    compGather.forEach(item => {
                                                        const {comp, isVisible} = item;
                                                        comp.setVisible(!isVisible);
                                                        comp.setDisabled(isVisible);
                                                    })

                                                    /*  // 设置多选模板配置
                                                      newTemplateNameComp = Ext.Object.merge(newTemplateNameComp, {
                                                          defaultListConfig: {
                                                              multiSelect: false,
                                                              selModel: {
                                                                  mode: 'SIMPLE',
                                                                  selType: 'checkboxmodel', //显示grid多选框
                                                              },
                                                          }
                                                      });*/
                                                }
                                            };

                                        me.setTestResultTitle(newValue);
                                        test_result.changeGrid(newValue);
                                        templateNameValue && newValueGather[newValue]();

                                        // 切换模板名组件 实现多选和单选模板间的切换
                                        uxfieldset.remove(templateName);
                                        uxfieldset.insert(2, newTemplateNameComp);

                                        // 重新获取新加的组件 并赋值
                                        const newTemplateName = uxfieldset.getComponent('templateName');
                                        newTemplateName.setValue(templateNameValue);
                                    }
                                }
                            },
                            {
                                xtype: 'combo',
                                displayField: 'display',
                                valueField: 'value',
                                editable: false,
                                name: 'fileType',
                                itemId: 'fileType',
                                fieldLabel: i18n.getKey('文件类型'),
                                value: 'PDF',
                                store: {
                                    fields: ['display', 'value'],
                                    data: [
                                        {
                                            display: 'PDF',
                                            value: 'PDF'
                                        },
                                        {
                                            display: 'SVG',
                                            value: 'SVG'
                                        }
                                    ]
                                }
                            },
                            {
                                xtype: 'gridcombo',
                                itemId: 'templateName',
                                name: 'templateName',
                                allowBlank: false,
                                haveReset: true,
                                isHiddenCheckSelected: false,
                                fieldLabel: i18n.getKey('模板'),
                                displayField: 'name',
                                valueField: 'name',
                                store: templateStore,
                                editable: false,
                                multiSelect: true,
                                matchFieldWidth: false,
                                gridCfg: {
                                    store: templateStore,
                                    height: 400,
                                    width: 800,
                                    selType: 'checkboxmodel', //显示grid多选框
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
                                            text: i18n.getKey('_id'),
                                            width: 120,
                                            dataIndex: '_id',
                                        },
                                        {
                                            text: i18n.getKey('name'),
                                            dataIndex: 'name',
                                            width: 250,
                                        },
                                        {
                                            text: i18n.getKey('description'),
                                            dataIndex: 'description',
                                            width: 250,
                                        },
                                        {
                                            text: i18n.getKey('type'),
                                            dataIndex: 'type',
                                            flex: 1
                                        },
                                    ],
                                    bbar: Ext.create('Ext.PagingToolbar', {
                                        store: templateStore,
                                        displayInfo: true,
                                    })
                                },
                                filterCfg: {
                                    layout: {
                                        type: 'column',
                                        columns: 3
                                    },
                                    defaults: {
                                        margin: 5,
                                        isLike: false,
                                    },
                                    items: [
                                        {
                                            xtype: 'numberfield',
                                            fieldLabel: i18n.getKey('id'),
                                            name: 'id',
                                            itemId: '_id',
                                            hideTrigger: true,
                                        },
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('name'),
                                            name: 'name',
                                            itemId: 'name'
                                        },
                                        {
                                            xtype: 'textfield',
                                            fieldLabel: i18n.getKey('description'),
                                            name: 'description',
                                            itemId: 'description'
                                        },
                                        {
                                            xtype: 'combo',
                                            fieldLabel: i18n.getKey('type'),
                                            name: 'type',
                                            itemId: 'type',
                                            valueField: 'value',
                                            displayField: 'display',
                                            editable: false,
                                            isLike: true,
                                            store: {
                                                fields: ['display', 'value'],
                                                data: [
                                                    {
                                                        display: 'COMPOSING',
                                                        value: 'COMPOSING'
                                                    },
                                                    {
                                                        display: 'CONFIGURATION',
                                                        value: 'CONFIGURATION'
                                                    }
                                                ]
                                            },
                                        }
                                    ]
                                },
                                autoCreateTestItem: function (fieldSet, newValue) {
                                    var parameters = {},
                                        createItem = [],
                                        breakpoint_test = fieldSet.getComponent('breakpoint_test'),
                                        items = breakpoint_test.items.items,
                                        itemsLength = items.length,
                                        templateNameValue = Object.values(newValue);

                                    var templateNameString = '',
                                        newParameters = [],
                                        templateNames = [];

                                    // 合并多选后的模板参数
                                    templateNameValue.forEach(item => {
                                        const {parameters, name} = item;
                                        templateNames.push(name);

                                        // 合并并去重数组
                                        newParameters = breakpoint_test.removeDuplicates(Ext.Array.merge(newParameters, parameters));
                                    })

                                    for (let i = 0; i < itemsLength; i++) {
                                        const originalData = items[i].getValue(),
                                            parameters2 = JSON.parse(JSON.stringify(newParameters));

                                        parameters2.forEach(item => {
                                            const {name} = item;
                                            Object.keys(originalData).forEach(key => {
                                                if (key === name) {
                                                    item['defaultValue'] = originalData[key];
                                                }
                                            })
                                        })

                                        createItem.push({
                                            title: `${i + 1}`,
                                            data: parameters2
                                        })
                                    }

                                    templateNameString = breakpoint_test.cutLengthString(templateNames.join(' & '), 40);

                                    breakpoint_test.removeAll();
                                    createItem.forEach(item => {
                                        const {title, data} = item;
                                        breakpoint_test.setFieldSetItem(breakpoint_test, data, title, templateNameString, templateNames);
                                    })
                                },
                                listeners: {
                                    change: function (combo, newValue, oldValue) {
                                        var uxfieldset = combo.ownerCt,
                                            panel = uxfieldset.ownerCt,
                                            test_model = uxfieldset.getComponent('test_model'),
                                            limitation_test = uxfieldset.getComponent('limitation_test'),
                                            breakpoint_test = uxfieldset.getComponent('breakpoint_test'),
                                            test_result = panel.getComponent('test_result'),
                                            test_result_limitation = test_result.getComponent('test_result_limitation'),
                                            test_result_breakpoint = test_result.getComponent('test_result_breakpoint'),
                                            compGather = [
                                                {
                                                    comp: test_result_limitation,
                                                    isVisible: true,
                                                },
                                                {
                                                    comp: limitation_test,
                                                    isVisible: true,
                                                },
                                                {
                                                    comp: test_result_breakpoint,
                                                    isVisible: false,
                                                },
                                                {
                                                    comp: breakpoint_test,
                                                    isVisible: false,
                                                },
                                            ],
                                            newValueGather = {
                                                limitation_test: function () {
                                                    compGather.forEach(item => {
                                                        const {comp, isVisible} = item;
                                                        comp.setVisible(isVisible);
                                                        comp.setDisabled(!isVisible);
                                                        breakpoint_test.setDisabled(true);
                                                        me.setTestResultTitle('limitation_test');
                                                    })
                                                },
                                                breakpoint_test: function () {
                                                    compGather.forEach(item => {
                                                        const {comp, isVisible} = item;
                                                        comp.setVisible(!isVisible);
                                                        comp.setDisabled(isVisible);
                                                        limitation_test.setDisabled(true);
                                                        me.setTestResultTitle('breakpoint_test');
                                                    })

                                                    combo.autoCreateTestItem(uxfieldset, newValue);
                                                }
                                            },
                                            model = test_model.getValue(),
                                            templateName = [],
                                            result = []

                                        Object.keys(newValue).forEach(item => {
                                            result = Ext.Array.merge(result, newValue[item]['parameters']);
                                            templateName.push(item);
                                        })

                                        limitation_test.diySetValue(result);
                                        breakpoint_test.modelData = result;
                                        combo.templateName = templateName;
                                        newValueGather[model]();
                                    }
                                }
                            },
                            {
                                xtype: 'uxfieldset',
                                colspan: 1,
                                rowspan: 3,
                                // hidden: true,
                                itemId: 'limitation_test',
                                name: 'limitation_test',
                                title: JSCreateFont('green', true, '极值测试', 12),
                                width: 600,
                                hidden: true,
                                allowBlank: false,
                                collapsible: true,
                                padding: '10 10 10 20',
                                defaults: {
                                    allowBlank: false,
                                    width: '100%',
                                    margin: '5 25 5 25',
                                },
                                filterArrayByKey: function (arr, key) {
                                    return Object.values(arr.reduce((accumulator, current) => {
                                        // 以指定的键为基础，更新对象
                                        accumulator[current[key]] = current;
                                        return accumulator;
                                    }, {}));
                                },
                                createFilterCommonNameComp: function (dataItems) {
                                    var me = this,
                                        result = me.filterArrayByKey(dataItems, 'itemId');

                                    me.removeAll();
                                    me.add(result);
                                },
                                diySetValue: function (data) {
                                    var me = this,
                                        result = [];
                                    console.log(data);
                                    if (!Ext.Object.isEmpty(data)) {
                                        data.forEach(item => {
                                            const {name, type, defaultValue, isIntermediateVariable} = item,
                                                typeGather = {
                                                    NUMBER: function () {
                                                        return {
                                                            xtype: 'fieldcontainer',
                                                            itemId: name,
                                                            name: name,
                                                            fieldLabel: i18n.getKey(name),
                                                            layout: 'hbox',
                                                            labelWidth: 120,
                                                            minCheckExpression: '',
                                                            maxCheckExpression: '',
                                                            diyGetValue: function () {
                                                                var me = this,
                                                                    {minCheckExpression, maxCheckExpression} = me,
                                                                    minValue = me.getComponent('minValue'),
                                                                    maxValue = me.getComponent('maxValue'),
                                                                    result = {
                                                                        parameterName: name,
                                                                        values: [minValue.getValue(), maxValue.getValue()],
                                                                    };

                                                                minCheckExpression && (result['minCheckExpression'] = minCheckExpression);
                                                                maxCheckExpression && (result['maxCheckExpression'] = maxCheckExpression);

                                                                return result
                                                            },
                                                            changeAddRuleIcon: function (btnId) {
                                                                const me = this,
                                                                    addRule = me.getComponent(btnId),
                                                                    minCheckExpression = btnId === 'addMinRule' ? me.minCheckExpression : me.maxCheckExpression,
                                                                    icon = minCheckExpression ? 'icon_config' : 'icon_add',
                                                                    tooltip = minCheckExpression ? `编辑规则(${minCheckExpression})` : '添加计算规则';

                                                                addRule.setIconCls(icon);
                                                                addRule.setTooltip(tooltip);
                                                            },
                                                            defaults: {
                                                                allowBlank: false
                                                            },
                                                            items: [
                                                                {
                                                                    xtype: 'numberfield',
                                                                    itemId: 'minValue',
                                                                    emptyText: '最小值(mm)',
                                                                    minValue: 0,
                                                                    width: 140
                                                                },
                                                                {
                                                                    xtype: 'button',
                                                                    iconCls: 'icon_add',
                                                                    tooltip: '添加最小值_计算规则',
                                                                    itemId: 'addMinRule',
                                                                    margin: '0 5 0 5',
                                                                    componentCls: "btnOnlyIcon",
                                                                    handler: function (btn) {
                                                                        const parentComp = btn.ownerCt,
                                                                            parameter = controller.getParameter(data, name);

                                                                        controller.createAddRule(parameter, parentComp, 'addMinRule');
                                                                    }
                                                                },
                                                                {
                                                                    xtype: 'displayfield',
                                                                    value: '~',
                                                                    margin: '0 5 0 5'
                                                                },
                                                                {
                                                                    xtype: 'numberfield',
                                                                    itemId: 'maxValue',
                                                                    emptyText: '最大值(mm)',
                                                                    minValue: 0,
                                                                    width: 140
                                                                },
                                                                {
                                                                    xtype: 'button',
                                                                    iconCls: 'icon_add',
                                                                    tooltip: '添加最大值_计算规则',
                                                                    itemId: 'addMaxRule',
                                                                    margin: '0 5 0 5',
                                                                    componentCls: "btnOnlyIcon",
                                                                    handler: function (btn) {
                                                                        const parentComp = btn.ownerCt,
                                                                            parameter = controller.getParameter(data, name);

                                                                        controller.createAddRule(parameter, parentComp, 'addMaxRule');
                                                                    }
                                                                }
                                                            ]
                                                        }
                                                    },
                                                    STRING: function () {
                                                        return {
                                                            xtype: 'fieldcontainer',
                                                            itemId: name,
                                                            name: name,
                                                            fieldLabel: i18n.getKey(name),
                                                            labelWidth: 120,
                                                            layout: 'hbox',
                                                            diyGetValue: function () {
                                                                var me = this,
                                                                    result = {},
                                                                    items = me.items.items;
                                                                items.forEach(item => {
                                                                    const {name} = item;
                                                                    result = {
                                                                        parameterName: name,
                                                                        values: [item.getValue()]
                                                                    }
                                                                })
                                                                return result;
                                                            },
                                                            items: [
                                                                {
                                                                    xtype: 'textfield',
                                                                    itemId: 'string',
                                                                    width: 300,
                                                                    name: name,
                                                                    value: defaultValue,
                                                                },
                                                            ]
                                                        }
                                                    },
                                                    BOOLEAN: function () {
                                                        return {
                                                            xtype: 'fieldcontainer',
                                                            itemId: name,
                                                            name: name,
                                                            fieldLabel: i18n.getKey(name),
                                                            labelWidth: 120,
                                                            layout: 'hbox',
                                                            diyGetValue: function () {
                                                                var me = this,
                                                                    result = {},
                                                                    items = me.items.items;
                                                                items.forEach(item => {
                                                                    const {name} = item;
                                                                    result = {
                                                                        parameterName: name,
                                                                        values: [item.getValue()]
                                                                    }
                                                                })
                                                                return result;
                                                            },
                                                            items: [
                                                                {
                                                                    xtype: 'booleancombo',
                                                                    itemId: 'boolean',
                                                                    width: 300,
                                                                    name: name,
                                                                    value: defaultValue,
                                                                },
                                                            ]
                                                        }
                                                    },
                                                }
                                            !isIntermediateVariable && result.push(typeGather[type]());
                                        })
                                        me.createFilterCommonNameComp(result);
                                    }
                                },
                                diyGetValue: function () {
                                    const me = this,
                                        result = [],
                                        items = me.items.items;
                                    items.forEach(item => {
                                        result.push(item.diyGetValue())
                                    })
                                    return result;
                                },
                                items: [],
                            },
                            {
                                xtype: 'uxfieldset',
                                title: JSCreateFont('green', true, '断点测试', 12),
                                itemId: 'breakpoint_test',
                                name: 'breakpoint_test',
                                hidden: true,
                                collapsible: true,
                                autoScroll: true,
                                layout: {
                                    type: 'column',
                                },
                                minWidth: 1000,
                                removeDuplicates: function (array) {
                                    const uniqueObjects = {},
                                        result = [];

                                    for (let i = 0; i < array.length; i++) {
                                        const obj = array[i],
                                            name = obj.name;

                                        if (!uniqueObjects[name]) {
                                            uniqueObjects[name] = true;
                                            result.push(obj);
                                        }
                                    }

                                    return result;
                                },
                                cutLengthString: function (value, length) { //剪裁过长的字符串
                                    var result = value;
                                    if (value?.length > length) {
                                        result = value.substring(0, length - 3) + '  ...';
                                    }
                                    return result;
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
                                        componentCls: false,
                                        iconCls: 'icon_add',
                                        margin: '10 5 5 5',
                                        tooltip: '添加_测试参数',
                                        itemId: 'addBtn',
                                        ui: 'default-toolbar-small',
                                        text: i18n.getKey('添加'),
                                        fieldCount: 1,
                                        handler: function (btn) {
                                            var fieldSet = btn.ownerCt.ownerCt,
                                                panel = fieldSet.ownerCt,
                                                templateNameComp = panel.getComponent('templateName'),
                                                templateNameValue = Object.values(templateNameComp.getValue());

                                            // 多模板
                                            if (templateNameValue.length > 1) {
                                                var templateNameString = '',
                                                    newParameters = [],
                                                    templateNames = [];

                                                // 合并多选后的模板参数
                                                templateNameValue.forEach(item => {
                                                    const {parameters, name} = item;
                                                    templateNames.push(name);
                                                    newParameters = Ext.Array.merge(newParameters, parameters);
                                                })

                                                newParameters = fieldSet.removeDuplicates(newParameters);
                                                templateNameString = fieldSet.cutLengthString(templateNames.join(' & '), 40);

                                                fieldSet.setFieldSetItem(fieldSet, newParameters, `${btn.fieldCount}`, templateNameString, templateNames);
                                                btn.fieldCount++;
                                            } else {
                                                // 单模板
                                                templateNameValue.forEach(item => {
                                                    const {parameters, name} = item;

                                                    fieldSet.setFieldSetItem(fieldSet, parameters, `${btn.fieldCount}`, name, [name]);
                                                    btn.fieldCount++;
                                                })
                                            }
                                        }
                                    },
                                    tipInfoBtn: {
                                        hidden: false,
                                        disabled: false,
                                        iconCls: 'icon_cancel',
                                        margin: '10 5 5 5',
                                        tooltip: '清空_测试参数',
                                        itemId: 'remove',
                                        handler: function (btn) {
                                            var fieldSet = btn.ownerCt.ownerCt;
                                            Ext.Msg.confirm('提示', '是否清除所有测试项？', function (selector) {
                                                if (selector === 'yes') {
                                                    fieldSet.removeAll();
                                                }
                                            })
                                        }
                                    }
                                },
                                defaults: {
                                    width: 300,
                                    allowBlank: false,
                                    margin: '5 25 5 25',
                                },
                                isFormField: true,
                                setFieldSetItem: function (fieldSet, data, index, templateNameString, templateNames) {
                                    var result = [];

                                    data.forEach(item => {
                                        const {
                                                name,
                                                type,
                                                defaultValue,
                                                isIntermediateVariable
                                            } = item,
                                            typeGather = {
                                                NUMBER: function () {
                                                    return {
                                                        xtype: 'numberfield',
                                                        itemId: name,
                                                        name: name,
                                                        fieldLabel: i18n.getKey(name),
                                                        value: defaultValue,
                                                        width: 300
                                                    };
                                                },
                                                STRING: function () {
                                                    return {
                                                        xtype: 'textfield',
                                                        itemId: name,
                                                        name: name,
                                                        fieldLabel: i18n.getKey(name),
                                                        value: defaultValue,
                                                        width: 300
                                                    }
                                                },
                                                BOOLEAN: function () {
                                                    return {
                                                        xtype: 'booleancombo',
                                                        itemId: name,
                                                        name: name,
                                                        fieldLabel: i18n.getKey(name),
                                                        value: defaultValue,
                                                        width: 300
                                                    }
                                                },
                                            }
                                        !isIntermediateVariable && result.push(typeGather[type]());
                                    });

                                    fieldSet.add({
                                        xtype: 'uxfieldset',
                                        title: JSCreateFont('green', true, `测试_${index}`, 15),
                                        width: 400,
                                        margin: '10 25 10 25',
                                        name: `testParams_${index}`,
                                        itemId: `testParams_${index}`,
                                        layout: 'vbox',
                                        autoScroll: true,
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
                                        defaults: {
                                            width: 300,
                                            allowBlank: false,
                                            margin: '5 25 10 25',
                                        },
                                        items: result,
                                        originalData: data, //记录原始数据
                                        templateName: templateNames, //记录模板名称
                                    });
                                },
                                getTemplateNames: function () {
                                    var result = [],
                                        me = this,
                                        items = me.items.items;
                                    items.forEach(item => {
                                        result = Ext.Array.merge(result, item.templateName);
                                    });
                                    return controller.arrayDeduplication(result);
                                },
                                diyGetValue: function () {
                                    const result = [],
                                        me = this,
                                        items = me.items.items;
                                    items.forEach(item => {
                                        result.push(item.getValue());
                                    })
                                    return result;
                                },
                                getItemsCount: function () {
                                    const me = this,
                                        items = me.items.items;
                                    return items.length;
                                },
                                isValid: function () {
                                    const me = this;
                                    return me.disabled || me.getItemsCount();
                                },
                                getName: function (comp) {
                                    return comp?.name;
                                },
                                validate: function (comp) {
                                    return true;
                                },
                                getErrors: function () {
                                    return '不允许为空';
                                },
                                clearInfo: function (comp) {
                                    const items = comp.items.items;
                                    items.forEach(item => {
                                        item.removeAll();
                                    })
                                },
                                getFieldLabel: function (comp) {
                                    return '断点测试';
                                },
                                items: [],
                                listeners: {
                                    add: function (comp) {
                                        const uxfieldset = comp.ownerCt,
                                            itemsCount = comp.getItemsCount(),
                                            templateName = uxfieldset.getComponent('templateName');

                                        // isDisableSingleTemplate && templateName.setDisabled(itemsCount);
                                    },
                                    remove: function (comp) {
                                        const uxfieldset = comp.ownerCt,
                                            itemsCount = comp.getItemsCount(),
                                            templateName = uxfieldset.getComponent('templateName');

                                        // isDisableSingleTemplate && templateName.setDisabled(itemsCount);
                                    }
                                }
                            }
                        ],
                    },
                    {
                        xtype: 'uxfieldset',
                        title: JSCreateFont('green', true, '测试结果(极值)', 15),
                        border: '1 0 0 0 ',
                        margin: '50 25 25 25',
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
                                iconCls: 'icon_import',
                                margin: '10 5 5 5',
                                tooltip: '导出记录',
                                itemId: 'importBtn',
                                ui: 'default-toolbar-small',
                                text: i18n.getKey('导出记录'),
                                menu: [],
                                handler: function () {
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
                        changeDataLabel: function (data, recordCount) {
                            var result = [],
                                newData = JSON.parse(JSON.stringify(data));

                            newData.forEach(dataItem => {
                                const {templateName, fileInfos} = dataItem;
                                fileInfos.forEach(item => {
                                    item['templateName'] = templateName;
                                    item['label'] = recordCount;

                                    result.push(item);
                                })
                            })

                            return result;
                        },
                        changeGrid: function (templateName) {
                            const me = this,
                                importBtn = Ext.ComponentQuery.query('#test_result button#importBtn')[0],
                                menu = importBtn.menu,
                                test_result_limitation = me.getComponent('test_result_limitation'),
                                test_result_breakpoint = me.getComponent('test_result_breakpoint'),
                                templateNameGather = {
                                    limitation_test: function () {
                                        // 清掉现在的
                                        menu.removeAll();
                                        // 取现在选中的
                                        test_result_limitation.menuItem.forEach(item => {
                                            menu.add(item);
                                        })
                                    },
                                    breakpoint_test: function () {
                                        // 清掉现在的
                                        menu.removeAll();
                                        // 取现在选中的
                                        test_result_breakpoint.menuItem.forEach(item => {
                                            menu.add(item);
                                        });
                                    }
                                }
                            templateNameGather[templateName]();
                        },
                        getTemplateData: function (templateName, data) {
                            var me = this,
                                result = []
                            data.forEach(item => {
                                if (item.templateName === templateName) {
                                    result = item;
                                }
                            })
                            return result;
                        },
                        setMenuItem: function (data, index, templateType, templateName) {
                            const me = this,
                                form = me.ownerCt,
                                test_result_limitation = me.getComponent('test_result_limitation'),
                                test_result_breakpoint = me.getComponent('test_result_breakpoint'),
                                importBtn = Ext.ComponentQuery.query('#test_result button#importBtn')[0],
                                templateNameGather = {
                                    limitation_test: function () {
                                        const result = {
                                            itemId: 'itemId_' + index,
                                            // text: `第 ${index} 次生成记录 (${JSCreateFont('green', true, templateName)})`,
                                            text: `第 ${index} 次生成记录`,
                                            handler: function (btn) {
                                                var url = DSServerPath + 'api/templates/excel';
                                                data?.forEach(item => {
                                                    var {templateName} = item;
                                                    controller.exportExcelGrid(url, item, `第${index}次生成记录(${templateName})`);
                                                })
                                            }
                                        };
                                        test_result_limitation.menuItem.push(result);
                                        return result;
                                    },
                                    breakpoint_test: function () {
                                        var menu = [],
                                            url = DSServerPath + 'api/templates/excel',
                                            test_input = form.getComponent('test_input'),
                                            breakpoint_test = test_input.getComponent('breakpoint_test'),
                                            templateNames = breakpoint_test.getTemplateNames(),
                                            result = {};

                                        templateNames.forEach((item, inx) => {
                                            menu.push({
                                                itemId: 'itemId_' + (inx + 1) + `_${item}`,
                                                text: `${JSCreateFont('green', true, item)}`,
                                                handler: function (btn) {
                                                    const newData = me.getTemplateData(item, data);
                                                    controller.exportExcelGrid(url, newData, item);
                                                },
                                            })
                                        })

                                        result = {
                                            itemId: 'itemId_' + index,
                                            text: `第 ${index} 次生成记录`,
                                            // tooltip: ` ${JSCreateFont('green', true, templateNames)}`,
                                            menu: menu
                                        }

                                        test_result_breakpoint.menuItem.push(result);
                                        return result;
                                    }
                                };

                            importBtn.menu.add(templateNameGather[templateType]());
                        },
                        diySetValue: function (data, requeryData, templateType) {
                            var me = this,
                                form = me.ownerCt,
                                test_input = form.getComponent('test_input'),
                                test_result_limitation = me.getComponent('test_result_limitation'),
                                test_result_breakpoint = me.getComponent('test_result_breakpoint'),
                                templateNameComp = test_input.getComponent('templateName'),
                                {templateName} = templateNameComp,
                                templateNameGather = {
                                    limitation_test: function () {
                                        var newData = me.changeDataLabel(data, ++me.limitationRecordCount);

                                        me.setMenuItem(data, me.limitationRecordCount, 'limitation_test', templateName);

                                        newData.forEach(item => {
                                            test_result_limitation.store.proxy.data.push(item);
                                        });

                                        test_result_limitation.store.load();
                                    },
                                    breakpoint_test: function () {
                                        var newData = me.changeDataLabel(data, ++me.breakpointRecordCount);

                                        me.setMenuItem(data, me.breakpointRecordCount, 'breakpoint_test', templateName);

                                        newData.forEach(item => {
                                            test_result_breakpoint.store.proxy.data.push(item);
                                        });
                                        test_result_breakpoint.store.load();
                                    }
                                }

                            templateNameGather[templateType]();
                        },
                        items: [
                            {
                                xtype: 'grid',
                                itemId: 'test_result_limitation',
                                name: 'test_result_limitation',
                                store: {
                                    fields: [
                                        {
                                            name: 'parameters',
                                            type: 'array'
                                        },
                                        {
                                            name: 'file',
                                            type: 'string'
                                        },
                                        {
                                            name: 'label',
                                            type: 'number'
                                        },
                                        {
                                            name: 'templateName',
                                            type: 'string'
                                        },
                                        {
                                            name: 'labelText',
                                            type: 'string',
                                            convert: function (value, record) {
                                                const templateName = record.get('templateName'),
                                                    label = record.get('label');
                                                return `第 ${label} 次生成记录 (模板: ${JSCreateFont('green', true, templateName)})`
                                            }
                                        },
                                    ],
                                    groupField: 'labelText',
                                    data: []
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
                                        text: '参数',
                                        flex: 1,
                                        dataIndex: 'parameters',
                                        renderer: function (value, metadata) {
                                            var result = [];
                                            value.forEach(item => {
                                                const {description, name, value} = item;
                                                result.push({
                                                    title: `${name} ${JSCreateFont('green', false, `(${description})`)}`,
                                                    value: value
                                                })
                                            })
                                            return JSCreateHTMLTable(result);
                                        }
                                    },
                                    {
                                        text: '模板',
                                        flex: 1,
                                        dataIndex: 'templateName'
                                    },
                                    {
                                        xtype: 'atagcolumn',
                                        dataIndex: 'file',
                                        text: '生成结果',
                                        flex: 1,
                                        getDisplayName: function (value, metadata, record) {
                                            metadata.tdAttr = 'data-qtip ="查看_生成结果"';
                                            return value ? '<a href="#">查看</a>' : '无生成结果';
                                        },
                                        clickHandler: function (value, metaData, record) {
                                            var id = record.get('id');
                                            value && window.open(value);
                                        }
                                    }
                                ],
                            },
                            {
                                xtype: 'grid',
                                itemId: 'test_result_breakpoint',
                                name: 'test_result_breakpoint',
                                store: {
                                    fields: [
                                        {
                                            name: 'parameters',
                                            type: 'array'
                                        },
                                        {
                                            name: 'file',
                                            type: 'string'
                                        },
                                        {
                                            name: 'label',
                                            type: 'number'
                                        },
                                        {
                                            name: 'templateName',
                                            type: 'string'
                                        },
                                        {
                                            name: 'labelText',
                                            type: 'string',
                                            convert: function (value, record) {
                                                const templateName = record.get('templateName'),
                                                    label = record.get('label');
                                                return `第 ${label} 次生成记录`
                                            }
                                        },
                                    ],
                                    groupField: 'labelText',
                                    data: []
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
                                hidden: true,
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
                                        text: '参数',
                                        flex: 1,
                                        dataIndex: 'parameters',
                                        renderer: function (value, metadata) {
                                            var result = [];
                                            value.forEach(item => {
                                                const {description, name, value} = item;
                                                result.push({
                                                    title: `${name}`,
                                                    value: value
                                                })
                                            })
                                            return JSCreateHTMLTable(result);
                                        }
                                    },
                                    {
                                        text: '模板',
                                        flex: 1,
                                        dataIndex: 'templateName'
                                    },
                                    {
                                        xtype: 'atagcolumn',
                                        dataIndex: 'file',
                                        text: '生成结果',
                                        flex: 1,
                                        getDisplayName: function (value, metadata, record) {
                                            metadata.tdAttr = 'data-qtip ="查看_生成结果"';
                                            return value ? '<a href="#">查看</a>' : '无生成结果';
                                        },
                                        clickHandler: function (value, metaData, record) {
                                            var id = record.get('id');
                                            value && window.open(value);
                                        }
                                    }
                                ],
                            }
                        ],
                    },
                ]
            },
        ];

        me.callParent();
    },
    constructor: function (config) {
        var me = this;
        me.initConfig(config);
        me.callParent([config]);
    },
})