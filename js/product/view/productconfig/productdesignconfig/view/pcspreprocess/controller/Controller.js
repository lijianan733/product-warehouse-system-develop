Ext.Loader.syncRequire([
    'CGP.common.commoncomp.SBomMaterialSelectField',
    'CGP.common.field.ProductGridCombo',
    'CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.config.Config',
    'CGP.common.commoncomp.PropertyModelIdCombo',
    'CGP.common.stepv2.StepPanelV2'
])
//添加根据[{"name":"materialMvOverrideConfig._id","value":"273996067","type":"number"}]来查询指定覆盖配置的内容
Ext.define('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.controller.Controller', {
    saveRecord: function (data, PMVTId, store, tipInfo, form, jsonEdit) {
        var controller = this;
        var url = adminPath + 'api/pagecontentschemapreprocessconfig/' + PMVTId + '/placeholders';
        if (form.createOrEdit == 'edit') {
            url += '/' + data._id;
        } else {
            if (data._id) {

            } else {
                data._id = JSGetCommonKey();
            }
        }
        //覆写配置
        if (JSGetQueryString('overrideConfigId')) {
            url = JSSetUrlParams(url, 'materialMvOverrideConfigId', JSGetQueryString('overrideConfigId'));
        }
        var method = form.createOrEdit == 'edit' ? 'PUT' : 'POST';
        JSAjaxRequest(url, method, false, data, null, function (require, success, response) {
            if (success) {
                var responseMessage = Ext.JSON.decode(response.responseText);
                if (responseMessage.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey(tipInfo));
                    if (store) {
                        store.loadPage(store.currentPage);
                    }
                    if (form) {
                        form.createOrEdit = 'edit';
                        form.recordId = responseMessage.data._id;
                        var title = form.title;
                        title = title.replace('新建', '编辑');
                        form.setTitle(title);
                        form.setValue(responseMessage.data);
                    }
                } else {
                    Ext.Msg.alert(i18n.getKey('requestFailed'), responseMessage.data.message);
                }
            }
        }, true);
    },
    deleteRecord: function (store, record, PMVTId, mask) {
        var url = adminPath + 'api/pagecontentschemapreprocessconfig/' + PMVTId + '/placeholders/' + record.getId();
        //覆写配置
        if (JSGetQueryString('overrideConfigId')) {
            url = JSSetUrlParams(url, 'materialMvOverrideConfigId', JSGetQueryString('overrideConfigId'));
        }
        JSAjaxRequest(url, "DELETE", true, null, null, function (require, success, response) {
            mask.hide();
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    Ext.Msg.alert(i18n.getKey('prompt'), '删除成功！');
                    store.loadPage(store.currentPage);
                }
            }
        }, true);
    },
    addProductMaterialViewTypeWin: function (record, productConfigDesignId, productId) {
        var me = this;
        var recordId = record ? record.getId() : null;
        var builderConfigTab = window.parent.Ext.getCmp('builderConfigTab');//最外面的tabs
        builderConfigTab.editProductMaterialViewType(recordId, productId, productConfigDesignId, productBomConfigId, schemaVersion);
    },
    editOperator: function (graphData, form, test) {
        form.aaa = 'test';
        graphData = JSON.parse(graphData);
        if (Ext.Object.isEmpty(graphData)) {
            graphData = {};
        }
        Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.EditPreprocessWindow', {
            graphData: graphData,
            form: form,
            test: test
        }).show();
    },

    editPcsPreprocess: function (recordId, productId, PMVTId, outTab) {
        var controller = this;
        var title = (recordId ? i18n.getKey('edit') : i18n.getKey('create')) + i18n.getKey('PCS') + i18n.getKey('preprocess');
        var pcsPreprocessView = outTab.getComponent('pcsPreprocessView');
        outTab.remove(pcsPreprocessView);
        pcsPreprocessView = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.EditCommonPCSForm', {
            PMVTId: PMVTId,
            recordId: recordId,
            itemId: 'pcsPreprocessView',
        });
        outTab.add(pcsPreprocessView);
        pcsPreprocessView.setTitle(title);
        outTab.setActiveTab(pcsPreprocessView);

    },
    /**
     * 编辑新建网格布局的预处理
     * @param recordId
     * @param productId
     * @param PMVTId
     * @param outTab
     */
    editGridPcsPreprocess: function (recordId, productId, PMVTId, outTab) {
        var controller = this;
        var title = '';
        if (recordId) {
            title = i18n.getKey('edit') + i18n.getKey('grid') + i18n.getKey('PCS') + i18n.getKey('preprocess') + '(' + recordId + ')';
        } else {
            title = i18n.getKey('create') + i18n.getKey('grid') + i18n.getKey('PCS') + i18n.getKey('preprocess');
        }
        var pcsPreprocessView = outTab.getComponent('gridPCSPreprocessView');
        outTab.remove(pcsPreprocessView);
        pcsPreprocessView = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.EditGridPCSPreProcessForm', {
            PMVTId: PMVTId,
            recordId: recordId,
            contentData: outTab.contentData,
            itemId: 'gridPCSPreprocessView',
        });
        outTab.add(pcsPreprocessView);
        pcsPreprocessView.setTitle(title);
        outTab.setActiveTab(pcsPreprocessView);
    },
    /**
     * 编辑PCSGridTempaltePreprocessItem
     */
    editGridPCSTemplateItem: function (outTab, record, PMVTId, pcsConfigData) {
        var controller = this;
        var title = (record ? i18n.getKey('edit') : i18n.getKey('create')) + i18n.getKey('预处理操作');
        /*     var gridPCSTemplateItem = outTab.getComponent('gridPCSTemplateItem');
             outTab.remove(gridPCSTemplateItem);*/
        if (record) {
            window.preprocessItemId = record.get('_id');
        } else {
            window.preprocessItemId = -1;
        }
        var gridPCSTemplateItem = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.view.gridpcstemplateitem.view.OutTab', {
            PMVTId: PMVTId,
            record: record,
            pcsConfigData: pcsConfigData,
            contentData: outTab.contentData,
            itemId: 'gridPCSTemplateItem',
        });
        var win = Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: title,
            width: 1200,
            height: 700,
            maximizable: true,
            record: record,
            items: [
                gridPCSTemplateItem
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        var tab = win.getComponent('gridPCSTemplateItem');
                        if (tab.isValid()) {
                            var result = tab.getValue();
                            console.log(result);
                            if (tab.record) {
                                for (var i in result) {
                                    tab.record.set(i, result[i]);
                                }
                            } else {
                                var preprocessItemsStore = Ext.data.StoreManager.get('preprocessItemsStore');
                                var records = preprocessItemsStore.add(result);
                                var newRecord = records[0];
                                tab.record = newRecord;
                                tab.setTitle(i18n.getKey('edit') + '_' + i18n.getKey('preprocessItem'));
                            }
                            win.close();
                        }
                    }
                }
            },
            //
            listeners: {
                beforedestroy: function () {
                    window.preprocessItemId = -1;
                },
            }
        });
        win.show();

        /*   outTab.add(gridPCSTemplateItem);
           gridPCSTemplateItem.setTitle(title);
           outTab.setActiveTab(gridPCSTemplateItem);*/
    },
    /**
     *通过pmvtId获取到pcs数据
     */
    getPCSData: function (pmvtId) {
        var result = null;
        var url = adminPath + 'api/pagecontentpreprocess/' + pmvtId + '/pageContentSchema';
        JSAjaxRequest(url, 'GET', false, null, null, function (request, successs, response) {
            if (successs) {
                var responseText = Ext.JSON.decode(response.responseText);
                result = responseText.data;
            }
        })
        return result;
    },
    /**
     * 创建PMVT条件本地上下文模板数据
     */
    buildPMVTContentData: function (productId) {
        var contentData = [];
        contentData = JSBuildProductContentData(productId);
        return contentData;
    },
    /**
     * 根据输入的模板数据自动生成完整的Gird预处理程序
     */
    builderGameTileData: function (data) {
        var displayData = data.display;
        var designData = data.design;
        var result = {
            condition: data.condition,
            index: data.index,
            description: data.description,
            conditionDTO: data.conditionDTO,
            itemQty: data.itemQty,
            layout: data.layout,
            itemSize: data.itemSize,
            clazz: 'com.qpp.cgp.domain.pcspreprocess.operatorconfig.PCSGridTemplatePreprocessCommonConfig',
            preprocessItems: [
                {
                    //显示页
                    conditionDTO: {
                        clazz: "com.qpp.cgp.domain.executecondition.InputCondition",
                        conditionType: "custom",
                        operation: {
                            clazz: "com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation",
                            expression: "function expression(args){return true;}",
                            multilingualKey: "com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation",
                            operations: []
                        }
                    },
                    condition: {
                        clazz: "com.qpp.cgp.value.ExpressionValueEx",
                        constraints: [],
                        expression: {
                            clazz: "com.qpp.cgp.expression.Expression",
                            expressionEngine: "JavaScript",
                            expression: "function expression(args){return true;}",
                            inputs: [],
                            resultType: "Boolean",
                        },
                        type: "Boolean"
                    },
                    description: "显示層预处理",
                    selector: "$.layers[1].items",
                    itemTemplate: {
                        "x": 0,
                        "y": 0,
                        "width": data.itemSize.width,
                        "height": data.itemSize.height,
                        "rotation": 0,
                        "clazz": "Container",
                        "items": [
                            {
                                "clazz": "Text",
                                "x": data.display.text.x,
                                "y": data.display.text.y,
                                "width": data.display.text.width,
                                "height": data.display.text.height,
                                "text": "Tile 1",
                                "style": {
                                    "fontFamily": "Arial",
                                    "color": 5519401,
                                    "fontSize": "10",
                                    "fontStyle": "normal",
                                    "weight": "normal"
                                }
                            },
                            {
                                "clazz": "Image",
                                "x": 0,
                                "y": (data.display.text.y + data.display.text.height),
                                "width": data.itemSize.width,
                                "height": data.itemSize.height - (data.display.text.height + data.display.text.y),
                                "imageName": data.display.image.imageName,
                                "imageWidth": data.itemSize.width,
                                "imageHeight": data.itemSize.height - (data.display.text.height + data.display.text.y)
                            }
                        ]
                    },
                    canvas: null,
                    itemProcesses: [{
                        fieldName: null,
                        fieldValue: data.display.jsonFilter.value,//function expression(input){return 'Tile'+(input.context['TimeIndex']+1)}",
                        operator: "update",
                        selector: data.display.jsonFilter.selector,
                        sortOrder: 1,
                    }]
                },
                {
                    //定制页
                    conditionDTO: {
                        "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
                        "conditionType": "custom",
                        "operation": {
                            "operations": [],
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.CustomExpressionOperation",
                            "expression": "function expression(args){return true;}"
                        }
                    },
                    condition: {
                        "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                        "constraints": [],
                        "expression": {
                            "clazz": "com.qpp.cgp.expression.Expression",
                            "expression": "function expression(args){return true;}",
                            "expressionEngine": "JavaScript",
                            "resultType": "Boolean"
                        },
                        "type": "Boolean"
                    },
                    description: "定制层预处理",
                    selector: "$.layers[0].items",
                    itemTemplate: {
                        clazz: "Container",
                        readOnly: false,
                        tags: [],
                        x: 0,
                        y: 0,
                        width: data.itemSize.width,
                        height: data.itemSize.height,
                        rotation: 0,
                        scale: 1,
                        items: [{
                            "clazz": "Container",
                            "readOnly": false,
                            "tags": [],
                            "x": data.design.innerContainer.x + data.design.innerContainer.padding.top,
                            "y": data.design.innerContainer.y + data.design.innerContainer.padding.left,
                            "width": data.itemSize.width - data.design.innerContainer.x - data.design.innerContainer.padding.top - data.design.innerContainer.padding.bottom,
                            "height": data.itemSize.height - data.design.innerContainer.y - data.design.innerContainer.padding.left - data.design.innerContainer.padding.right,
                            "scale": 1,
                            "clipPath": data.design.innerContainer.clipPath ? {
                                "clazz": "Path",
                                "d": data.design.innerContainer.clipPath.d,
                                "visible": true
                            } : null,
                            "items": [{
                                "clazz": "Picture",
                                "readOnly": false,
                                "tags": [],
                                "x": 0,
                                "y": 0,
                                "width": data.itemSize.width - data.design.innerContainer.x - data.design.innerContainer.padding.top - data.design.innerContainer.padding.bottom,
                                "height": data.itemSize.height - data.design.innerContainer.y - data.design.innerContainer.padding.left - data.design.innerContainer.padding.right,
                                "scale": 1,
                                "printFile": "",
                                "imageName": data.design.innerContainer.imageName
                            }]
                        }]
                    },
                    canvas: {
                        "selector": {
                            "clazz": "com.qpp.cgp.value.ExpressionValueEx",
                            "type": "Array",
                            "constraints": [],
                            "expression": {
                                "clazz": "com.qpp.cgp.expression.Expression",
                                "resultType": "Array",
                                "expressionEngine": "JavaScript",
                                "inputs": [],
                                "expression": "function expression(input){" +
                                    "var itemQty= input.context.itemQty;" +
                                    "var titleArray = [];" +
                                    "for(var i = 0;i < itemQty;i++){" +
                                    "titleArray.push('$.layers[0].items['+i+'].items[0]')" +
                                    "}" +
                                    "return titleArray}",
                                "multilingualKey": "com.qpp.cgp.expression.Expression"
                            }
                        },
                        "operationType": "Replace",
                        "canvas": {
                            '_id': '133829',
                            "clazz": "Canvas",
                            "description": "GameTile通用约束",
                            "containPath": {
                                "clazz": "SelectorCanvasContainerPath",
                                "selector": "$.layers[0].items[0].items[0]"
                            },
                            "constraints": [
                                {
                                    "clazz": "CanvasConstraint",
                                    "elements": [{
                                        "priority": 1,
                                        "filter": {
                                            "clazz": "ClassCanvasElementFilter",
                                            "isInclude": true,
                                            "className": "Picture"
                                        },
                                        "clazz": "CanvasConstraintElement"
                                    }],
                                    "rules": [{
                                        "clazz": "ElementActionConstraintRule",
                                        "value": {
                                            "rtType": {
                                                "clazz": "com.qpp.cgp.domain.bom.attribute.RtType",
                                                "_id": "10591343"
                                            },
                                            "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                                            "objectJSON": {"enable": true, "clazz": "EnableRtType"}
                                        },
                                        "key": "ENABLE$EDIT"
                                    }]
                                },
                                {
                                    "clazz": "CanvasConstraint",
                                    "elements": [{
                                        "priority": 2,
                                        "filter": {
                                            "clazz": "ClassCanvasElementFilter",
                                            "isInclude": true,
                                            "className": "MultiLineText"
                                        },
                                        "clazz": "CanvasConstraintElement"
                                    }],
                                    "rules": [{
                                        "clazz": "ElementActionConstraintRule",
                                        "value": {
                                            "rtType": {
                                                "clazz": "com.qpp.cgp.domain.bom.attribute.RtType",
                                                "_id": "10591343"
                                            },
                                            "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                                            "objectJSON": {"enable": true, "clazz": "EnableRtType"}
                                        },
                                        "key": "ENABLE$EDIT"
                                    }, {
                                        "clazz": "ContinuousItemQtyConstraintRule",
                                        "maxValue": null,
                                        "minValue": 0,
                                        "isEqualToMax": null,
                                        "isEqualToMin": true
                                    }, {
                                        "clazz": "ElementActionConstraintRule",
                                        "value": {
                                            "rtType": {
                                                "clazz": "com.qpp.cgp.domain.bom.attribute.RtType",
                                                "_id": "10591343"
                                            },
                                            "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                                            "objectJSON": {"enable": true, "clazz": "EnableRtType"}
                                        },
                                        "key": "ENABLE$DELETE"
                                    }, {
                                        "clazz": "ElementActionConstraintRule",
                                        "value": {
                                            "rtType": {
                                                "clazz": "com.qpp.cgp.domain.bom.attribute.RtType",
                                                "_id": "10591343"
                                            },
                                            "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                                            "objectJSON": {"enable": true, "clazz": "EnableRtType"}
                                        },
                                        "key": "ENABLE$TRANSFORM"
                                    }, {
                                        "clazz": "ElementActionConstraintRule",
                                        "value": {
                                            "rtType": {
                                                "clazz": "com.qpp.cgp.domain.bom.attribute.RtType",
                                                "_id": "10591343"
                                            },
                                            "clazz": "com.qpp.cgp.domain.bom.runtime.RtObject",
                                            "objectJSON": {"enable": true, "clazz": "EnableRtType"}
                                        },
                                        "key": "ENABLE$DRAG"
                                    },
                                        data.design.moveAreaConstraintRule
                                    ]
                                }
                            ]
                        }
                    },
                    "itemProcesses": []
                }],
        };
        console.log(result);
        return result;
    },
    addValidBtn: function (page) {
        //添加检测配置是否正确功能入口
        var toolbar = page.down("toolbar[@dock='top']");
        var MVTId = JSGetQueryString('PMVTId');
        toolbar.insert(8, {
            xtype: 'button',
            width: 180,
            iconCls: 'icon_test',
            text: i18n.getKey('测试PCS预处理运行结果'),
            handler: function (btn) {
                /**
                 * 校验配置
                 * @param mvtId
                 * @param propertyId
                 * @param externalContext
                 * @param win
                 */
                var checkConfig = function (MVTId, propertyId, externalContext, win) {
                    var url = adminPath + 'api/pagecontentschemapreprocessconfig/preprocess/' + MVTId + '/' + propertyId + '/pageContentSchema/v2';
                    JSAjaxRequest(url, 'POST', false, externalContext, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                /*  JSShowJsonDataV2(responseText.data, '运行结果');*/
                                //使用PCS编辑页查看
                                //预处理的结果存到52080718这条配置，然后打开查看
                                var saveUrl = adminPath + 'api/pageContentSchemas';
                                var jsonData = responseText.data;
                                jsonData._id = 52080718;
                                //处理数据,预处理结果是id全部一样的
                                jsonData.layers
                                var count = 1;
                                JSObjectEachItem(jsonData.layers, function (item) {
                                    if (item.clazz) {
                                        item._id = count;
                                        count++;
                                    }
                                });
                                JSAjaxRequest(saveUrl, 'POST', false, jsonData, false, function (require, success, response) {
                                    if (success) {
                                        var responseText = Ext.JSON.decode(response.responseText)
                                        if (responseText.success) {
                                            var tab = page.ownerCt;
                                            var url = path + 'partials/pagecontentschemav3/edit.html?id=52080718';
                                            if (jsonData.structVersion == 2) {
                                                url = path + 'partials/pagecontentschema/edit.html?id=52080718';
                                            }
                                            var newPanel = tab.add({
                                                id: 'PCSValidResult' + JSGetUUID(),
                                                title: i18n.getKey('PCS预处理校验结果'),
                                                html: '<iframe id="tabs_iframe_PCSValidResult" src="' + url + '" width="100%" ' +
                                                    'height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>',
                                                closable: true
                                            });
                                            tab.setActiveTab(newPanel);
                                            win.close();
                                        }
                                    }
                                });
                            }
                        }
                    }, true);
                };
                /**
                 * 获取物料上下文信息
                 * @param propertyModelId
                 * @param mappingConfigId
                 * @param designConfigId
                 * @param materialPath
                 * @returns {*}
                 */
                var getMaterialContext = function (propertyModelId, mappingConfigId='', designConfigId, materialPath) {
                    var result = {};
                    var url = adminPath + 'api/materialMvts/calculateContext' +
                        '?propertyModelId=' + propertyModelId +
                        '&mappingConfigId=' + mappingConfigId +
                        '&designConfigId=' + designConfigId +
                        '&materialPath=' + materialPath +
                        '&needProductInfo=true';
                    JSAjaxRequest(url, 'GET', false, null, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                result = responseText.data
                            }
                        }
                    });
                    return result;
                };
                /**
                 * 获取物料映射信息
                 * @returns {*[]}
                 */
                var getMaterialMapping = function () {
                    var mappingDataArr = [];
                    var mappingUrl = adminPath + `api/productConfigMappings/bomConfigIds?bomConfigIds=` + JSGetQueryString('productBomConfigId');
                    JSAjaxRequest(mappingUrl, 'GET', false, false, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText) {
                                mappingDataArr = responseText.data;
                            }
                        }
                    });
                    return mappingDataArr;
                };
                /**
                 * 获取到pmvt信息
                 * @param mvtId
                 * @param type
                 */
                var getMVTInfo = function (pmvtId) {
                    var result = null;
                    var url = adminPath + 'api/productMaterialViewTypes/' + pmvtId;
                    JSAjaxRequest(url, 'GET', false, false, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                result = responseText.data
                            }
                        }
                    });
                    return result;
                };
                //分两段处理逻辑，SMVT/PMVT 和MMVT
                var handlerPMVT = function (MVTId) {
                    var mappingDataArr = getMaterialMapping();
                    var stepWin = Ext.create('Ext.window.Window', {
                        modal: true,
                        title: '测试PCS预处理运行结果',
                        items: [{
                            xtype: 'step_panel_v2',
                            saveHandler: function () {
                                var me = this;
                                var win = me.ownerCt;
                                var firstPanel = me.getPanelByIndex(0);
                                var firstPanelData = firstPanel.getValue();
                                var secondPanel = me.getCurrentPanel();
                                var secondPanelData = secondPanel.getValue();
                                JSSetLoading(true);
                                setTimeout(function () {
                                    console.log(firstPanelData, secondPanelData)
                                    var propertyModelId = firstPanelData.propertyModelId;
                                    checkConfig(MVTId, propertyModelId, secondPanelData, win);
                                    JSSetLoading(false);
                                }, 250);
                            },
                            stepOuterToolBarCfg: {
                                layout: {
                                    type: 'hbox',
                                    align: 'center',
                                    pack: 'center'
                                },
                            },
                            stepBarCfg: {
                                height: 65,
                                width: '100%',
                                margin: '10 0 0 0',
                                allowItemClick: false,
                                allowClickChangeProcess: false,
                                stepItemContainerArr: [
                                    {
                                        xtype: 'step_item_container',
                                        stepTitleConfig: {
                                            width: '100%',
                                            html: '<font color="green" style="font-weight: bold">获取运行上下文</font>'

                                        },
                                        stepItemV2Config: {},
                                    },
                                    {
                                        xtype: 'step_item_container',
                                        stepTitleConfig: {
                                            width: '100%',
                                            html: '<font color="green" style="font-weight: bold">以指定上下文测试</font>'
                                        },
                                        stepItemV2Config: {},
                                    },
                                ],
                            },
                            items: [
                                {
                                    xtype: 'errorstrickform',
                                    itemId: 'form',
                                    width: 450,
                                    layout: {
                                        type: 'vbox'
                                    },
                                    defaults: {
                                        margin: '5 25',
                                        allowBlank: false,
                                        width: '100%'
                                    },
                                    items: [
                                        {
                                            xtype: 'property_model_id_combo',
                                            name: 'propertyModelId',
                                            itemId: 'propertyModelId',
                                            fieldLabel: 'propertyModelId'
                                        },
                                        {
                                            xtype: 'gridcombo',
                                            fieldLabel: '物料映射配置Id',
                                            name: 'materialMappingId',
                                            itemId: 'materialMappingId',
                                            tipInfo: '如果当前PCS预处理使用了物料的上下文，则该项为必填;如果未用物料上下文，则可为空',
                                            displayField: 'id',
                                            valueField: 'id',
                                            haveReset: true,
                                            allowBlank: true,
                                            editable: false,
                                            store: {
                                                xtype: 'store',
                                                proxy: {
                                                    type: 'memory'
                                                },
                                                fields: [
                                                    'id', 'status', 'configVersion', 'mappingVersion', 'description', 'bomVersions'
                                                ],
                                                data: mappingDataArr,
                                            },
                                            getDisplayValue: function () {
                                                var me = this,
                                                    dv = [];
                                                Ext.Object.each(me.value, function (k, v) {
                                                    var a = v['description'] + '(' + v[me.displayField] + ')';
                                                    if (!Ext.isEmpty(a))
                                                        dv.push(a);
                                                });
                                                return dv.join(',');
                                            },
                                            matchFieldWidth: false,
                                            gridCfg: {
                                                height: 350,
                                                width: 800,
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        dataIndex: 'id',
                                                        width: 100
                                                    },
                                                    {
                                                        text: i18n.getKey('status'),
                                                        dataIndex: 'status',
                                                        renderer: function (value, metaData, record) {
                                                            var status = {
                                                                '0': '删除',
                                                                '1': '草稿',
                                                                '2': '测试',
                                                                '3': '上线'
                                                            };
                                                            return status[value];
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('configVersion'),
                                                        dataIndex: 'configVersion',
                                                        renderer: function (value) {
                                                            return '<font color="green">' + value + '</font>'
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('material') + i18n.getKey('mappingVersion'),
                                                        dataIndex: 'mappingVersion',
                                                        width: 200,
                                                    },
                                                    {
                                                        text: i18n.getKey('description'),
                                                        width: 200,
                                                        dataIndex: 'description',
                                                    },
                                                    {
                                                        text: i18n.getKey('bomVersions'),
                                                        dataIndex: 'bomCompatibilities',
                                                        xtype: 'arraycolumn',
                                                        minWidth: 200,
                                                        flex: 1,
                                                        sortable: false,
                                                        lineNumber: 5,
                                                    },
                                                ],
                                            },
                                            diyGetValue: function () {
                                                return this.getArrayValue()?.id;
                                            },
                                        }
                                    ]
                                },
                                {
                                    xtype: 'json_data_panel',
                                    itemId: 'json_data_panel',
                                    showValue: true,//默认只显示key
                                    editable: true,//显示的value和key字段是否可以编辑
                                    jsonTreePanelConfig: {},
                                    rawData: {},
                                    width: 750,
                                    height: 550,
                                    isHiddenRawDateForm: true,//是否可以隐藏原始数据的form
                                    isHiddenCurrentDataFrom: false,//是否隐藏当前配置数据的from
                                    initData: function () {
                                        var me = this;
                                        console.log('xxxxxxxxx');
                                        var data = me.ownerCt.getPrePanel().getValue();
                                        var propertyModelId = data.propertyModelId;
                                        var materialMappingId = data.materialMappingId;
                                        var designConfigId = JSGetQueryString('designConfigId');
                                        var materialPath = JSGetQueryString('materialPath');
                                        var externalContext = getMaterialContext(propertyModelId, materialMappingId, designConfigId, materialPath);
                                        me.jsonTreePanel.setValue(externalContext);
                                    }
                                }
                            ],
                            listeners: {
                                activeChange: function () {
                                    var me = this;
                                    var win = me.ownerCt;
                                    win.center();
                                }
                            }
                        }]
                    });
                    stepWin.show();


                    /*    var mappingDataArr = getMaterialMapping();
                        var win = Ext.create('Ext.window.Window', {
                            title: '测试PCS预处理运行结果',
                            modal: true,
                            constrain: true,
                            layout: 'fit',
                            items: [{
                                xtype: 'errorstrickform',
                                itemId: 'form',
                                width: 450,
                                layout: {
                                    type: 'vbox'
                                },
                                defaults: {
                                    margin: '5 25',
                                    allowBlank: false,
                                    width: '100%'
                                },
                                items: [
                                    {
                                        xtype: 'property_model_id_combo',
                                        name: 'propertyModelId',
                                        itemId: 'propertyModelId',
                                        fieldLabel: 'propertyModelId'
                                    },
                                    {
                                        xtype: 'gridcombo',
                                        fieldLabel: '物料映射配置Id',
                                        name: 'materialMappingId',
                                        itemId: 'materialMappingId',
                                        tipInfo: '如果当前PCS预处理使用了物料的上下文，则该项为必填;如果未用物料上下文，则可为空',
                                        displayField: 'id',
                                        valueField: 'id',
                                        haveReset: true,
                                        allowBlank: true,
                                        editable: false,
                                        store: {
                                            xtype: 'store',
                                            proxy: {
                                                type: 'memory'
                                            },
                                            fields: [
                                                'id', 'status', 'configVersion', 'mappingVersion', 'description', 'bomVersions'
                                            ],
                                            data: mappingDataArr,
                                        },
                                        getDisplayValue: function () {
                                            var me = this,
                                                dv = [];
                                            Ext.Object.each(me.value, function (k, v) {
                                                var a = v['description'] + '(' + v[me.displayField] + ')';
                                                if (!Ext.isEmpty(a))
                                                    dv.push(a);
                                            });
                                            return dv.join(',');
                                        },
                                        matchFieldWidth: false,
                                        gridCfg: {
                                            height: 350,
                                            width: 800,
                                            columns: [
                                                {
                                                    text: i18n.getKey('id'),
                                                    dataIndex: 'id',
                                                    width: 100
                                                },
                                                {
                                                    text: i18n.getKey('status'),
                                                    dataIndex: 'status',
                                                    renderer: function (value, metaData, record) {
                                                        var status = {'0': '删除', '1': '草稿', '2': '测试', '3': '上线'};
                                                        return status[value];
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('configVersion'),
                                                    dataIndex: 'configVersion',
                                                    renderer: function (value) {
                                                        return '<font color="green">' + value + '</font>'
                                                    }
                                                },
                                                {
                                                    text: i18n.getKey('material') + i18n.getKey('mappingVersion'),
                                                    dataIndex: 'mappingVersion',
                                                    width: 200,
                                                },
                                                {
                                                    text: i18n.getKey('description'),
                                                    width: 200,
                                                    dataIndex: 'description',
                                                },
                                                {
                                                    text: i18n.getKey('bomVersions'),
                                                    dataIndex: 'bomCompatibilities',
                                                    xtype: 'arraycolumn',
                                                    minWidth: 200,
                                                    flex: 1,
                                                    sortable: false,
                                                    lineNumber: 5,
                                                },
                                            ],
                                        },
                                        diyGetValue: function () {
                                            return this.getArrayValue()?.id;
                                        },
                                    }
                                ]
                            }],
                            bbar: {
                                xtype: 'bottomtoolbar',
                                saveBtnCfg: {
                                    handler: function (btn) {
                                        var win = btn.ownerCt.ownerCt;
                                        var form = win.getComponent('form');
                                        if (form.isValid()) {
                                            JSSetLoading(true);
                                            setTimeout(function () {
                                                var data = form.getValue();
                                                var propertyModelId = data.propertyModelId;
                                                var materialMappingId = data.materialMappingId;
                                                var designConfigId = JSGetQueryString('designConfigId');
                                                var materialPath = JSGetQueryString('materialPath');
                                                var externalContext = materialMappingId ? getMaterialContext(propertyModelId, materialMappingId, designConfigId, materialPath) : {};
                                                checkConfig(MVTId, propertyModelId, externalContext, win);
                                                JSSetLoading(false);
                                            }, 250);
                                        }
                                    }
                                }
                            }
                        });
                        win.show();*/
                }
                var handlerMMVT = function (MVTId) {
                    var productBomStore = Ext.create('CGP.product.view.productconfig.productbomconfig.store.ProductBomConfigStore', {
                        params: {},
                        autoLoad: false,
                    });


                    var stepWin = Ext.create('Ext.window.Window', {
                        modal: true,
                        title: '测试PCS预处理运行结果',
                        items: [{
                            xtype: 'step_panel_v2',
                            saveHandler: function () {
                                var me = this;
                                var win = me.ownerCt;
                                var firstPanel = me.getPanelByIndex(0);
                                var firstPanelData = firstPanel.getValue();
                                var secondPanel = me.getCurrentPanel();
                                var secondPanelData = secondPanel.getValue();
                                JSSetLoading(true);
                                setTimeout(function () {
                                    console.log(firstPanelData, secondPanelData)
                                    var propertyModelId = firstPanelData.propertyModelId;
                                    checkConfig(MVTId, propertyModelId, secondPanelData, win);
                                    JSSetLoading(false);
                                }, 250);
                            },
                            stepOuterToolBarCfg: {
                                layout: {
                                    type: 'hbox',
                                    align: 'center',
                                    pack: 'center'
                                },
                            },
                            stepBarCfg: {
                                height: 65,
                                width: '100%',
                                margin: '10 0 0 0',
                                allowItemClick: false,
                                allowClickChangeProcess: false,
                                stepItemContainerArr: [
                                    {
                                        xtype: 'step_item_container',
                                        stepTitleConfig: {
                                            width: '100%',
                                            html: '<font color="green" style="font-weight: bold">获取运行上下文</font>'

                                        },
                                        stepItemV2Config: {},
                                    },
                                    {
                                        xtype: 'step_item_container',
                                        stepTitleConfig: {
                                            width: '100%',
                                            html: '<font color="green" style="font-weight: bold">以指定上下文测试</font>'
                                        },
                                        stepItemV2Config: {},
                                    },
                                ],
                            },
                            items: [
                                {
                                    xtype: 'errorstrickform',
                                    itemId: 'form',
                                    width: 500,
                                    layout: 'vbox',
                                    defaults: {
                                        margin: '5 25',
                                        allowBlank: false,
                                        flex: 1,
                                        width: '100%',
                                        disabled: true,
                                    },
                                    items: [

                                        {

                                            xtype: 'property_model_id_combo',
                                            name: 'propertyModelId',
                                            itemId: 'propertyModelId',
                                            fieldLabel: 'propertyModelId',
                                            disabled: false,
                                            checkChangeBuffer: 500,
                                            listeners: {
                                                change: function (field, newValue, oldValue) {
                                                    var product = field.ownerCt.getComponent('product');
                                                    if (newValue) {
                                                        var url = adminPath + 'api/attributeProperty/' + newValue;
                                                        field.ownerCt.mask();
                                                        JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
                                                            if (success) {
                                                                var responseText = Ext.JSON.decode(response.responseText);
                                                                if (responseText.success) {
                                                                    var result = responseText.data;
                                                                    console.log(result);
                                                                    product.setDisabled(false);
                                                                    product.setInitialValue([result.configurableProductId])
                                                                }
                                                            }
                                                            field.ownerCt.unmask();
                                                        })
                                                    } else {
                                                        product.setValue();
                                                    }
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'productgridcombo',
                                            itemId: 'product',
                                            name: 'product',
                                            fieldLabel: i18n.getKey('产品'),
                                            allowBlank: false,
                                            displayField: 'name',
                                            valueField: 'id',
                                            productType: 'Configurable',
                                            valueType: 'recordData',
                                            diySetValue: function (data) {
                                                var me = this;
                                                if (data) {
                                                    me.setValue(data);
                                                }
                                            },
                                            diyGetValue: function () {
                                                return this.getArrayValue()?.id;
                                            },
                                            listeners: {
                                                change: function (field, newValue, oldValue) {
                                                    var bomId = field.ownerCt.getComponent('bomConfigId');
                                                    var value = field.getArrayValue();
                                                    if (value) {
                                                        bomId.setDisabled(false);
                                                        bomId.store.proxy.url = adminPath + 'api/productConfigBoms/productId';
                                                        window.aimProudctId = value.id;
                                                        bomId.setValue();
                                                    } else {
                                                        bomId.setValue();
                                                        window.aimProudctId = '';
                                                    }
                                                }
                                            }
                                        },
                                        {
                                            xtype: 'gridcombo',
                                            itemId: 'bomConfigId',
                                            name: 'bomConfigId',
                                            allowBlank: false,
                                            fieldLabel: i18n.getKey('Bom配置'),
                                            displayField: 'id',
                                            valueField: 'id',
                                            store: productBomStore,
                                            editable: false,
                                            valueType: 'recordData',
                                            matchFieldWidth: false,
                                            filterCfg: {
                                                minHeight: 80,
                                                layout: {
                                                    type: 'column',
                                                    columns: 2
                                                },
                                                items: [
                                                    {
                                                        name: '_id',
                                                        xtype: 'numberfield',
                                                        hideTrigger: true,
                                                        fieldLabel: i18n.getKey('id'),
                                                        itemId: 'id'
                                                    },
                                                    {
                                                        name: 'pageType',
                                                        xtype: 'textfield',
                                                        hideTrigger: true,
                                                        fieldLabel: i18n.getKey('pageType'),
                                                        itemId: 'pageType'
                                                    },
                                                    {
                                                        name: 'productId',
                                                        xtype: 'hiddenfield',
                                                        fieldLabel: i18n.getKey('productId'),
                                                        itemId: 'productId',
                                                        diyGetValue: function () {
                                                            return window.aimProudctId;
                                                        }
                                                    },
                                                    {
                                                        xtype: 'textfield',
                                                        name: 'versionedAttribute._id',
                                                        fieldLabel: i18n.getKey('属性版本编号'),
                                                        itemId: 'versionedAttribute._id',
                                                    }
                                                ]
                                            },
                                            gridCfg: {
                                                store: productBomStore,
                                                height: 350,
                                                width: 800,
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        dataIndex: 'id',
                                                        itemId: 'id',
                                                        sortable: true,
                                                        width: 100
                                                    },
                                                    {
                                                        text: i18n.getKey('status'),
                                                        dataIndex: 'status',
                                                        itemId: 'status',
                                                        renderer: function (value, metaData, record) {
                                                            var status = {
                                                                '0': '删除',
                                                                '1': '草稿',
                                                                '2': '测试',
                                                                '3': '上线'
                                                            };
                                                            return status[value];
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('type'),
                                                        dataIndex: 'type',
                                                        itemId: 'type'
                                                    },
                                                    {
                                                        text: i18n.getKey('configVersion'),
                                                        dataIndex: 'configVersion',
                                                        itemId: 'configVersion',
                                                        renderer: function (value) {
                                                            return '<font color="green">' + value + '</font>'
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('configValue'),
                                                        dataIndex: 'configValue',
                                                        itemId: 'configValue'
                                                    }, {
                                                        text: i18n.getKey('属性版本Id'),
                                                        dataIndex: 'versionedProductAttributeId',
                                                        width: 110,
                                                        itemId: 'versionedProductAttributeId'
                                                    },
                                                ],
                                                bbar: {
                                                    xtype: 'pagingtoolbar',
                                                    store: productBomStore,
                                                }
                                            },
                                            diyGetValue: function () {
                                                return this.getArrayValue()?.id;
                                            },
                                            listeners: {
                                                expand: function () {
                                                    var me = this;
                                                    me.store.load();
                                                },
                                                change: function (field, newValue, oldValue) {
                                                    var value = field.getArrayValue();
                                                    var materialPath = field.ownerCt.getComponent('materialPath');
                                                    materialPath.setDisabled(!value);
                                                    var designConfigId = field.ownerCt.getComponent('designConfigId');
                                                    var mappingConfigId = field.ownerCt.getComponent('mappingConfigId');
                                                    if (value) {
                                                        materialPath.setRootMaterialInfo(value.material._id);
                                                        designConfigId.setDisabled(false);
                                                        mappingConfigId.setDisabled(false);
                                                        var designUrl = adminPath + 'api/productConfigDesigns/bomConfigIds' + `?bomConfigIds=${value.id}`;
                                                        JSAjaxRequest(designUrl, 'GET', true, false, false, function (require, success, response) {
                                                            if (success) {
                                                                var responseText = Ext.JSON.decode(response.responseText);
                                                                if (responseText) {
                                                                    designConfigId.store.proxy.data = responseText.data;
                                                                    designConfigId.store.load();
                                                                }
                                                            }
                                                        });
                                                        var mappingUrl = adminPath + 'api/productConfigMappings/bomConfigIds' + `?bomConfigIds=${value.id}`;
                                                        JSAjaxRequest(mappingUrl, 'GET', true, false, false, function (require, success, response) {
                                                            if (success) {
                                                                var responseText = Ext.JSON.decode(response.responseText);
                                                                if (responseText) {
                                                                    mappingConfigId.store.proxy.data = responseText.data;
                                                                    mappingConfigId.store.load();
                                                                }
                                                            }
                                                        });
                                                    } else {
                                                        designConfigId.setValue();
                                                        mappingConfigId.setValue();
                                                    }
                                                }
                                            },
                                        },
                                        {
                                            xtype: 'gridcombo',
                                            itemId: 'designConfigId',
                                            name: 'designConfigId',
                                            allowBlank: false,
                                            fieldLabel: i18n.getKey('designConfigId'),
                                            displayField: 'id',
                                            valueField: 'id',
                                            editable: false,
                                            store: {
                                                xtype: 'store',
                                                proxy: {
                                                    type: 'memory'
                                                },
                                                data: [],
                                                fields: [
                                                    'id', 'status', 'configVersion', 'mappingVersion', 'description', 'bomVersions'
                                                ]
                                            },
                                            matchFieldWidth: false,
                                            gridCfg: {
                                                height: 350,
                                                width: 800,
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        dataIndex: 'id',
                                                        width: 100
                                                    },
                                                    {
                                                        text: i18n.getKey('status'),
                                                        dataIndex: 'status',
                                                        renderer: function (value, metaData, record) {
                                                            var status = {
                                                                '0': '删除',
                                                                '1': '草稿',
                                                                '2': '测试',
                                                                '3': '上线'
                                                            };
                                                            return status[value];
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('configVersion'),
                                                        dataIndex: 'configVersion',
                                                        renderer: function (value) {
                                                            return '<font color="green">' + value + '</font>'
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('material') + i18n.getKey('mappingVersion'),
                                                        dataIndex: 'mappingVersion',
                                                        width: 200,
                                                    },
                                                    {
                                                        text: i18n.getKey('description'),
                                                        width: 200,
                                                        dataIndex: 'description',
                                                    },
                                                    {
                                                        text: i18n.getKey('bomVersions'),
                                                        dataIndex: 'bomCompatibilities',
                                                        xtype: 'arraycolumn',
                                                        minWidth: 200,
                                                        flex: 1,
                                                        sortable: false,
                                                        lineNumber: 5,
                                                    },
                                                ],
                                            },
                                            diyGetValue: function () {
                                                return this.getArrayValue()?.id;
                                            },
                                        },
                                        {
                                            xtype: 'gridcombo',
                                            name: 'mappingConfigId',
                                            itemId: 'mappingConfigId',
                                            allowBlank: false,
                                            haveReset: true,
                                            fieldLabel: 'mappingConfigId',
                                            displayField: 'id',
                                            valueField: 'id',
                                            editable: false,
                                            store: {
                                                xtype: 'store',
                                                proxy: {
                                                    type: 'memory'
                                                },
                                                fields: [
                                                    'id', 'status', 'configVersion', 'mappingVersion', 'description', 'bomVersions'
                                                ],
                                                data: [],
                                            },
                                            matchFieldWidth: false,
                                            gridCfg: {
                                                height: 350,
                                                width: 800,
                                                columns: [
                                                    {
                                                        text: i18n.getKey('id'),
                                                        dataIndex: 'id',
                                                        width: 100
                                                    },
                                                    {
                                                        text: i18n.getKey('status'),
                                                        dataIndex: 'status',
                                                        renderer: function (value, metaData, record) {
                                                            var status = {
                                                                '0': '删除',
                                                                '1': '草稿',
                                                                '2': '测试',
                                                                '3': '上线'
                                                            };
                                                            return status[value];
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('configVersion'),
                                                        dataIndex: 'configVersion',
                                                        renderer: function (value) {
                                                            return '<font color="green">' + value + '</font>'
                                                        }
                                                    },
                                                    {
                                                        text: i18n.getKey('material') + i18n.getKey('mappingVersion'),
                                                        dataIndex: 'mappingVersion',
                                                        width: 200,
                                                    },
                                                    {
                                                        text: i18n.getKey('description'),
                                                        width: 200,
                                                        dataIndex: 'description',
                                                    },
                                                    {
                                                        text: i18n.getKey('bomVersions'),
                                                        dataIndex: 'bomCompatibilities',
                                                        xtype: 'arraycolumn',
                                                        minWidth: 200,
                                                        flex: 1,
                                                        sortable: false,
                                                        lineNumber: 5,
                                                    },
                                                ],
                                            },
                                            diyGetValue: function () {
                                                return this.getArrayValue()?.id;
                                            },
                                        },
                                        {
                                            xtype: 'sbom_material_selectfield',
                                            name: 'materialPath',
                                            itemId: 'materialPath',
                                            allowBlank: false,
                                            rootMaterialId: null,
                                            tipInfo: '物料路径',
                                            diyGetValue: function () {
                                                var str = this.getValue();
                                                return str.replaceAll('-', ',');
                                            }
                                        },
                                    ]
                                },
                                {
                                    xtype: 'json_data_panel',
                                    itemId: 'json_data_panel',
                                    showValue: true,//默认只显示key
                                    editable: true,//显示的value和key字段是否可以编辑
                                    jsonTreePanelConfig: {},
                                    rawData: {},
                                    width: 750,
                                    height: 550,
                                    isHiddenRawDateForm: true,//是否可以隐藏原始数据的form
                                    isHiddenCurrentDataFrom: false,//是否隐藏当前配置数据的from
                                    initData: function () {
                                        var me = this;
                                        console.log('xxxxxxxxx');
                                        var data = me.ownerCt.getPrePanel().getValue();
                                        var propertyModelId = data.propertyModelId;
                                        var materialMappingId = data.mappingConfigId;
                                        var designConfigId = data.designConfigId;
                                        var materialPath = data.materialPath;
                                        var externalContext = getMaterialContext(propertyModelId, materialMappingId, designConfigId, materialPath);
                                        me.jsonTreePanel.setValue(externalContext);
                                    }
                                }
                            ],
                            listeners: {
                                activeChange: function () {
                                    var me = this;
                                    var win = me.ownerCt;
                                    win.center();
                                }
                            }
                        }]
                    });
                    stepWin.show();


                    /*                    var win = Ext.create('Ext.window.Window', {
                                            title: '测试PCS预处理运行结果',
                                            model: true,
                                            constrain: true,
                                            layout: 'fit',
                                            items: [{
                                                xtype: 'errorstrickform',
                                                itemId: 'form',
                                                width: 500,
                                                layout: 'vbox',
                                                defaults: {
                                                    margin: '5 25',
                                                    allowBlank: false,
                                                    flex: 1,
                                                    width: '100%',
                                                    disabled: true,
                                                },
                                                items: [
                                                    {
                                                        xtype: 'combo',
                                                        emptyText: 'PropertyModelId',
                                                        name: 'propertyModelId',
                                                        itemId: 'propertyModelId',
                                                        allowBlank: false,
                                                        haveReset: true,
                                                        autoSelect: false,
                                                        disabled: false,
                                                        forceSelection: false,
                                                        growToLongestValue: false,
                                                        queryCaching: false,
                                                        queryMode: 'local',
                                                        valueField: 'value',
                                                        displayField: 'display',
                                                        fieldLabel: 'propertyModelId',
                                                        checkChangeBuffer: 500,
                                                        store: {
                                                            xtype: 'store',
                                                            data: [],
                                                            fields: [
                                                                {
                                                                    type: 'string', name: 'value'
                                                                }, 'display'
                                                            ]
                                                        },
                                                        listeners: {
                                                            afterrender: function () {
                                                                var arr = [];
                                                                var str = Ext.util.Cookies.get('propertyModelId');
                                                                if (str) {
                                                                    arr = Ext.JSON.decode(str);
                                                                    var newArr = arr.map(function (item) {
                                                                        return {
                                                                            value: item,
                                                                            display: item
                                                                        };
                                                                    })
                                                                    arr = newArr;
                                                                }
                                                                this.store.proxy.data = arr;
                                                                this.store.load();
                                                            },
                                                            change: function (field, newValue, oldValue) {
                                                                var product = field.ownerCt.getComponent('product');
                                                                if (newValue) {
                                                                    var url = adminPath + 'api/attributeProperty/' + newValue;
                                                                    field.ownerCt.mask();
                                                                    JSAjaxRequest(url, 'GET', true, null, false, function (require, success, response) {
                                                                        if (success) {
                                                                            var responseText = Ext.JSON.decode(response.responseText);
                                                                            if (responseText.success) {
                                                                                var result = responseText.data;
                                                                                console.log(result);
                                                                                product.setDisabled(false);
                                                                                product.setInitialValue([result.configurableProductId])
                                                                            }
                                                                        }
                                                                        field.ownerCt.unmask();
                                                                    })
                                                                } else {
                                                                    product.setValue();
                                                                }
                                                            }
                                                        }
                                                    },
                                                    {
                                                        xtype: 'productgridcombo',
                                                        itemId: 'product',
                                                        name: 'product',
                                                        fieldLabel: i18n.getKey('产品'),
                                                        allowBlank: false,
                                                        displayField: 'name',
                                                        valueField: 'id',
                                                        productType: 'Configurable',
                                                        valueType: 'recordData',
                                                        diySetValue: function (data) {
                                                            var me = this;
                                                            if (data) {
                                                                me.setValue(data);
                                                            }
                                                        },
                                                        diyGetValue: function () {
                                                            return this.getArrayValue()?.id;
                                                        },
                                                        listeners: {
                                                            change: function (field, newValue, oldValue) {
                                                                var bomId = field.ownerCt.getComponent('bomConfigId');
                                                                var value = field.getArrayValue();
                                                                if (value) {
                                                                    bomId.setDisabled(false);
                                                                    bomId.store.proxy.url = adminPath + 'api/productConfigBoms/productId';
                                                                    window.aimProudctId = value.id;
                                                                    bomId.setValue();
                                                                } else {
                                                                    bomId.setValue();
                                                                    window.aimProudctId = '';
                                                                }
                                                            }
                                                        }
                                                    },
                                                    {
                                                        xtype: 'gridcombo',
                                                        itemId: 'bomConfigId',
                                                        name: 'bomConfigId',
                                                        allowBlank: false,
                                                        fieldLabel: i18n.getKey('Bom配置'),
                                                        displayField: 'id',
                                                        valueField: 'id',
                                                        store: productBomStore,
                                                        editable: false,
                                                        valueType: 'recordData',
                                                        matchFieldWidth: false,
                                                        filterCfg: {
                                                            minHeight: 80,
                                                            layout: {
                                                                type: 'column',
                                                                columns: 2
                                                            },
                                                            items: [
                                                                {
                                                                    name: '_id',
                                                                    xtype: 'numberfield',
                                                                    hideTrigger: true,
                                                                    fieldLabel: i18n.getKey('id'),
                                                                    itemId: 'id'
                                                                },
                                                                {
                                                                    name: 'pageType',
                                                                    xtype: 'textfield',
                                                                    hideTrigger: true,
                                                                    fieldLabel: i18n.getKey('pageType'),
                                                                    itemId: 'pageType'
                                                                },
                                                                {
                                                                    name: 'productId',
                                                                    xtype: 'hiddenfield',
                                                                    fieldLabel: i18n.getKey('productId'),
                                                                    itemId: 'productId',
                                                                    diyGetValue: function () {
                                                                        return window.aimProudctId;
                                                                    }
                                                                },
                                                                {
                                                                    xtype: 'textfield',
                                                                    name: 'versionedAttribute._id',
                                                                    fieldLabel: i18n.getKey('属性版本编号'),
                                                                    itemId: 'versionedAttribute._id',
                                                                }
                                                            ]
                                                        },
                                                        gridCfg: {
                                                            store: productBomStore,
                                                            height: 350,
                                                            width: 800,
                                                            columns: [
                                                                {
                                                                    text: i18n.getKey('id'),
                                                                    dataIndex: 'id',
                                                                    itemId: 'id',
                                                                    sortable: true,
                                                                    width: 100
                                                                },
                                                                {
                                                                    text: i18n.getKey('status'),
                                                                    dataIndex: 'status',
                                                                    itemId: 'status',
                                                                    renderer: function (value, metaData, record) {
                                                                        var status = {'0': '删除', '1': '草稿', '2': '测试', '3': '上线'};
                                                                        return status[value];
                                                                    }
                                                                },
                                                                {
                                                                    text: i18n.getKey('type'),
                                                                    dataIndex: 'type',
                                                                    itemId: 'type'
                                                                },
                                                                {
                                                                    text: i18n.getKey('configVersion'),
                                                                    dataIndex: 'configVersion',
                                                                    itemId: 'configVersion',
                                                                    renderer: function (value) {
                                                                        return '<font color="green">' + value + '</font>'
                                                                    }
                                                                },
                                                                {
                                                                    text: i18n.getKey('configValue'),
                                                                    dataIndex: 'configValue',
                                                                    itemId: 'configValue'
                                                                }, {
                                                                    text: i18n.getKey('属性版本Id'),
                                                                    dataIndex: 'versionedProductAttributeId',
                                                                    width: 110,
                                                                    itemId: 'versionedProductAttributeId'
                                                                },
                                                            ],
                                                            bbar: {
                                                                xtype: 'pagingtoolbar',
                                                                store: productBomStore,
                                                            }
                                                        },
                                                        diyGetValue: function () {
                                                            return this.getArrayValue()?.id;
                                                        },
                                                        listeners: {
                                                            expand: function () {
                                                                var me = this;
                                                                me.store.load();
                                                            },
                                                            change: function (field, newValue, oldValue) {
                                                                var value = field.getArrayValue();
                                                                var materialPath = field.ownerCt.getComponent('materialPath');
                                                                materialPath.setDisabled(!value);
                                                                var designConfigId = field.ownerCt.getComponent('designConfigId');
                                                                var mappingConfigId = field.ownerCt.getComponent('mappingConfigId');
                                                                if (value) {
                                                                    materialPath.setRootMaterialInfo(value.material._id);
                                                                    designConfigId.setDisabled(false);
                                                                    mappingConfigId.setDisabled(false);
                                                                    var designUrl = adminPath + 'api/productConfigDesigns/bomConfigIds' + `?bomConfigIds=${value.id}`;
                                                                    JSAjaxRequest(designUrl, 'GET', true, false, false, function (require, success, response) {
                                                                        if (success) {
                                                                            var responseText = Ext.JSON.decode(response.responseText);
                                                                            if (responseText) {
                                                                                designConfigId.store.proxy.data = responseText.data;
                                                                                designConfigId.store.load();
                                                                            }
                                                                        }
                                                                    });
                                                                    var mappingUrl = adminPath + 'api/productConfigMappings/bomConfigIds' + `?bomConfigIds=${value.id}`;
                                                                    JSAjaxRequest(mappingUrl, 'GET', true, false, false, function (require, success, response) {
                                                                        if (success) {
                                                                            var responseText = Ext.JSON.decode(response.responseText);
                                                                            if (responseText) {
                                                                                mappingConfigId.store.proxy.data = responseText.data;
                                                                                mappingConfigId.store.load();
                                                                            }
                                                                        }
                                                                    });
                                                                } else {
                                                                    designConfigId.setValue();
                                                                    mappingConfigId.setValue();
                                                                }
                                                            }
                                                        },
                                                    },
                                                    {
                                                        xtype: 'gridcombo',
                                                        itemId: 'designConfigId',
                                                        name: 'designConfigId',
                                                        allowBlank: false,
                                                        fieldLabel: i18n.getKey('designConfigId'),
                                                        displayField: 'id',
                                                        valueField: 'id',
                                                        editable: false,
                                                        store: {
                                                            xtype: 'store',
                                                            proxy: {
                                                                type: 'memory'
                                                            },
                                                            data: [],
                                                            fields: [
                                                                'id', 'status', 'configVersion', 'mappingVersion', 'description', 'bomVersions'
                                                            ]
                                                        },
                                                        matchFieldWidth: false,
                                                        gridCfg: {
                                                            height: 350,
                                                            width: 800,
                                                            columns: [
                                                                {
                                                                    text: i18n.getKey('id'),
                                                                    dataIndex: 'id',
                                                                    width: 100
                                                                },
                                                                {
                                                                    text: i18n.getKey('status'),
                                                                    dataIndex: 'status',
                                                                    renderer: function (value, metaData, record) {
                                                                        var status = {'0': '删除', '1': '草稿', '2': '测试', '3': '上线'};
                                                                        return status[value];
                                                                    }
                                                                },
                                                                {
                                                                    text: i18n.getKey('configVersion'),
                                                                    dataIndex: 'configVersion',
                                                                    renderer: function (value) {
                                                                        return '<font color="green">' + value + '</font>'
                                                                    }
                                                                },
                                                                {
                                                                    text: i18n.getKey('material') + i18n.getKey('mappingVersion'),
                                                                    dataIndex: 'mappingVersion',
                                                                    width: 200,
                                                                },
                                                                {
                                                                    text: i18n.getKey('description'),
                                                                    width: 200,
                                                                    dataIndex: 'description',
                                                                },
                                                                {
                                                                    text: i18n.getKey('bomVersions'),
                                                                    dataIndex: 'bomCompatibilities',
                                                                    xtype: 'arraycolumn',
                                                                    minWidth: 200,
                                                                    flex: 1,
                                                                    sortable: false,
                                                                    lineNumber: 5,
                                                                },
                                                            ],
                                                        },
                                                        diyGetValue: function () {
                                                            return this.getArrayValue()?.id;
                                                        },
                                                    },
                                                    {
                                                        xtype: 'gridcombo',
                                                        name: 'mappingConfigId',
                                                        itemId: 'mappingConfigId',
                                                        allowBlank: false,
                                                        haveReset: true,
                                                        fieldLabel: 'mappingConfigId',
                                                        displayField: 'id',
                                                        valueField: 'id',
                                                        editable: false,
                                                        store: {
                                                            xtype: 'store',
                                                            proxy: {
                                                                type: 'memory'
                                                            },
                                                            fields: [
                                                                'id', 'status', 'configVersion', 'mappingVersion', 'description', 'bomVersions'
                                                            ],
                                                            data: [],
                                                        },
                                                        matchFieldWidth: false,
                                                        gridCfg: {
                                                            height: 350,
                                                            width: 800,
                                                            columns: [
                                                                {
                                                                    text: i18n.getKey('id'),
                                                                    dataIndex: 'id',
                                                                    width: 100
                                                                },
                                                                {
                                                                    text: i18n.getKey('status'),
                                                                    dataIndex: 'status',
                                                                    renderer: function (value, metaData, record) {
                                                                        var status = {'0': '删除', '1': '草稿', '2': '测试', '3': '上线'};
                                                                        return status[value];
                                                                    }
                                                                },
                                                                {
                                                                    text: i18n.getKey('configVersion'),
                                                                    dataIndex: 'configVersion',
                                                                    renderer: function (value) {
                                                                        return '<font color="green">' + value + '</font>'
                                                                    }
                                                                },
                                                                {
                                                                    text: i18n.getKey('material') + i18n.getKey('mappingVersion'),
                                                                    dataIndex: 'mappingVersion',
                                                                    width: 200,
                                                                },
                                                                {
                                                                    text: i18n.getKey('description'),
                                                                    width: 200,
                                                                    dataIndex: 'description',
                                                                },
                                                                {
                                                                    text: i18n.getKey('bomVersions'),
                                                                    dataIndex: 'bomCompatibilities',
                                                                    xtype: 'arraycolumn',
                                                                    minWidth: 200,
                                                                    flex: 1,
                                                                    sortable: false,
                                                                    lineNumber: 5,
                                                                },
                                                            ],
                                                        },
                                                        diyGetValue: function () {
                                                            return this.getArrayValue()?.id;
                                                        },
                                                    },
                                                    {
                                                        xtype: 'sbom_material_selectfield',
                                                        name: 'materialPath',
                                                        itemId: 'materialPath',
                                                        allowBlank: false,
                                                        rootMaterialId: null,
                                                        tipInfo: '物料路径',
                                                        diyGetValue: function () {
                                                            var str = this.getValue();
                                                            return str.replaceAll('-', ',');
                                                        }
                                                    },
                                                ]
                                            }],
                                            bbar: {
                                                xtype: 'bottomtoolbar',
                                                saveBtnCfg: {
                                                    handler: function (btn) {
                                                        var win = btn.ownerCt.ownerCt;
                                                        var form = win.getComponent('form');
                                                        if (form.isValid()) {
                                                            JSSetLoading(true);
                                                            setTimeout(function () {
                                                                var data = form.getValue();
                                                                var propertyModelId = data.propertyModelId;
                                                                var materialMappingId = data.mappingConfigId;
                                                                var designConfigId = data.designConfigId;
                                                                var materialPath = data.materialPath;
                                                                var externalContext = getMaterialContext(propertyModelId, materialMappingId, designConfigId, materialPath);
                                                                checkConfig(MVTId, propertyModelId, externalContext, win);
                                                                JSSetLoading(false);
                                                            }, 250);
                                                        }
                                                    }
                                                }
                                            }
                                        });
                                        win.show();*/
                };
                if (JSGetQueryString('productBomConfigId')) {
                    handlerPMVT(MVTId);
                } else {
                    handlerMMVT(MVTId);
                }
            }
        });
    },
    /**
     * 模板新建PCS数据
     * @param PMVTId
     * @param outTab
     */
    createAction_1: function (PMVTId, outTab, configId, uxgrid) {
        //获取整个pcs预处理数据
        var url = adminPath + `api/pagecontentschemapreprocessconfig/${configId}`;
        JSAjaxRequest(url, "GET", true, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    responseText.data.pcsPreprocessPlaceholderConfigs = responseText.data.pcsPreprocessPlaceholderConfigs || [];
                    var pcsPreprocessPlaceholderConfigs = responseText.data.pcsPreprocessPlaceholderConfigs;
                    var arr = CGP.product.view.productconfig.productdesignconfig.view.pcspreprocess.config.Config.pcsPreprocessPlaceholderConfigs;
                    var indexArr = [];
                    //判断index,新建index
                    var max = 0;
                    pcsPreprocessPlaceholderConfigs.map(function (item) {
                        if (max <= item.index) {
                            max = item.index;
                        }
                    });
                    arr.map(function (item, index, array) {
                        var _id = JSGetCommonKey(false);
                        item.index = max + index + 1;
                        item._id = _id;
                        responseText.data.pcsPreprocessPlaceholderConfigs.push(item);
                    });
                    console.log(responseText.data.pcsPreprocessPlaceholderConfigs);
                    //保存
                    var url = adminPath + `api/pagecontentschemapreprocessconfig/${configId}`;
                    JSAjaxRequest(url, 'PUT', true, responseText.data, false, function (require, success, response) {
                        if (success) {
                            var responseText = Ext.JSON.decode(response.responseText);
                            if (responseText.success) {
                                uxgrid.grid.store.load();
                                Ext.Msg.alert('提醒', '添加成功');

                            }
                        }
                    }, true);
                }
            }
        }, true);


    }
})
