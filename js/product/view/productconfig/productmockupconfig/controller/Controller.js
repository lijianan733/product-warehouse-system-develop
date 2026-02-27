/**
 * @author xiu
 * @date 2024/3/12
 */
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.ValueExField',

])
Ext.define('CGP.product.view.productconfig.productmockupconfig.controller.Controller', {
    editQuery: function (url, jsonData, isEdit, successMsg) {
        var data = [],
            method = isEdit ? 'PUT' : 'POST';
        // newSuccessMsg = method === 'POST' ? 'addsuccessful' : 'saveSuccess';

        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, successMsg, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, true);
        return data;
    },

    getQuery: function (url) {
        var data = [];

        JSAjaxRequestForAttributeVersion(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        })
        return data;
    },

    deleteQuery: function (url) {
        JSAjaxRequestForAttributeVersion(url, 'DELETE', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    console.log(responseText.data.content || responseText.data);
                }
            }
        }, true)
    },

    //异步修改存在加载动画
    asyncEditQuery: function (url, jsonData, isEdit, callFn, successMsg, attributeVersionId) {
        var method = isEdit ? 'PUT' : 'POST';

        JSAjaxRequestForAttributeVersion(url, method, true, jsonData, successMsg, callFn, true, attributeVersionId);
    },

    /**
     * 剪裁图片地址
     */
    extractFileName: function (url) {
        var startIndex = url.lastIndexOf('/') + 1;
        var endIndex = url.length;
        return url.substring(startIndex, endIndex);
    },

    /**
     * 判断图片地址
     */
    isAbsoluteURL: function (url) {
        // 匹配绝对路径 URL 的正则表达式
        var regex = /^(?:[a-z]+:)?\/\//i;
        return regex.test(url);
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
     * 往tabPanel上添加panel
     */
    JSTabPanelOpen: function (src, title, id) {
        var tabPanel = window.parent.Ext.getCmp('builderConfigTab'),
            originalPanel = tabPanel.getComponent(id);

        if (originalPanel) {
            tabPanel.remove(originalPanel);
        }

        const panel = tabPanel.add({
            id: id,
            title: title,
            html: '<iframe id="' + id + '" src="' + src + '" width="100%" height="100%" frameBorder="0" onactivate="Ext.menu.MenuMgr.hideAll();"></iframe>',
            closable: true
        });

        tabPanel.setActiveTab(panel);
    },

    JSTabPanelClose: function (id) {
        var tabPanel = window.parent.Ext.getCmp('builderConfigTab'),
            originalPanel = tabPanel.getComponent(id);

        if (originalPanel) {
            tabPanel.remove(originalPanel);
        }
    },

    // 向iframe中发送数据
    postIframeData: function (name, data) {
        var authIframe = document.getElementById('tabs_iframe_' + name);
        authIframe && authIframe.contentWindow.postMessage(JSON.stringify(data), '*');
    },

    // 接收传递进iframe的数据
    receiptIframeData: function (callFn) {
        window.addEventListener('message', function (e) {
            try {
                let data = e.data;
                callFn(data);
            } catch (error) {
                console.log(error);
            }
        });
    },

    // 接收iframe数据 刷新store
    loadStore: function (store) {
        const controller = this;
        controller.receiptIframeData(function (data) {
            if (data && (typeof data === 'string')) {
                let newData = JSON.parse(data),
                    {status} = newData,
                    statusGather = {
                        load: function () {
                            store.load();
                        }
                    }

                statusGather[status]();
            }
        })
    },

    // 处理stages
    disposeStages: function (stages) {
        var result = [];
        stages.forEach(item => {
            const {degree, width, height} = item,
                copyItem = JSON.parse(JSON.stringify(item));

            copyItem.type = item.clazz === 'com.qpp.cgp.domain.image.pipeline.process.Crop' ? 'clip' : 'rotate';
            delete copyItem.clazz;
            delete copyItem.sortOrder;

            if (degree) {
                copyItem['angle'] = degree;
                delete copyItem.degree;
            }
            if (width) {
                copyItem['w'] = width;
                delete copyItem.width;
            }
            if (height) {
                copyItem['h'] = height;
                delete copyItem.height;
            }
            result.push(copyItem);
        })
        return result;
    },


    // 获取图层数据
    getLayerProcessParams: function (data) {
        var me = this,
            result = [];

        data.forEach(item => {
            const {code, imageLayerUrl, type, imagePipeline} = item,
                stages = imagePipeline?.stages;

            result.push({
                "code": code,
                "type": type,
                "imageUrl": imageLayerUrl,
                "imagePipeline": stages ? me.disposeStages(stages) : []
            })
        })
        return result;
    },

    // 创建测试图层预览窗口
    createMockUpImageTestWin: function (params) {
        const
            container = this,
            {
                id,
                imageLayer,
                templateCode,
                outputFormat,
                propertyModelId
            } = params;


        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            width: 800,
            title: i18n.getKey('测试图层预览') + `  ${JSCreateFont('#ff0000', true, '(仅获取 IMAGE类型 图层)')}`,
            items: [
                {
                    xtype: 'grid',
                    itemId: 'grid',
                    store: {
                        fields: [
                            {
                                name: 'type',
                                type: 'string'
                            },
                            {
                                name: 'code',
                                type: 'string'
                            },
                            {
                                name: '_id',
                                type: 'string'
                            },
                            {
                                name: 'isDelete',
                                type: 'boolean'
                            },
                            {
                                name: 'clazz',
                                type: 'string'
                            },
                            {
                                name: 'imageHeight',
                                type: 'number'
                            },
                            {
                                name: 'imageWidth',
                                type: 'number'
                            },

                            {
                                name: 'mockupGenerateConfigId',
                                type: 'string'
                            },

                            // color
                            {
                                name: 'color',
                                type: 'object'
                            },
                            {
                                name: 'colorDTO',
                                type: 'object'
                            },


                            // mask
                            {
                                name: 'visible',
                                type: 'object'
                            },
                            {
                                name: 'visibleDTO',
                                type: 'object'
                            },

                            // image
                            {
                                name: 'imageSource',
                                type: 'object'
                            },
                            {
                                name: 'imagePipeline',
                                type: 'object'
                            },
                            {
                                name: 'condition',
                                type: 'object'
                            },
                            {
                                name: 'conditionDTO',
                                type: 'object'
                            },
                            {
                                name: 'stages',
                                type: 'array'
                            },
                            {
                                name: 'imageLayerUrl',
                                type: 'string'
                            }
                        ],
                        data: imageLayer
                    },
                    autoScroll: true,
                    columns: [
                        {
                            xtype: 'rownumberer',
                            width: 45,
                        },
                        {
                            width: 300,
                            dataIndex: 'code',
                            text: i18n.getKey('code'),
                            renderer: function (value, metadata, record) {
                                var type = record.get('type'),
                                    result = value;
                                if (type === 'OTHER') {
                                    result += JSCreateFont('#c13127', true, ` <无效>`);
                                }
                                return result;
                            }
                        },
                        {
                            width: 120,
                            dataIndex: 'type',
                            text: i18n.getKey('type'),
                        },
                        {
                            xtype: 'componentcolumn',
                            text: i18n.getKey('输入预览图'),
                            flex: 1,
                            renderer: function (value, m, record, col, row, store, gridView) {
                                return {
                                    xtype: 'fileuploadv2',
                                    width: 450,
                                    fieldLabel: false,
                                    name: 'imageUrl',
                                    itemId: 'imageUrl',
                                    editable: true,
                                    // allowBlank: false,
                                    isShowImage: false,
                                    formFileName: 'file',
                                    filePathCfg: {
                                        listeners: {
                                            change: function (fileUpload, value) {
                                                imageLayer[col]['imageLayerUrl'] = value;
                                            }
                                        }
                                    }
                                }
                            }
                        },
                    ]
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            grid = win.getComponent('grid'),
                            // data = grid.store.proxy.data,
                            isValid = true,
                            data = imageLayer,
                            url = adminPath + `api/mockupGenerateConfigs/${id}/render/test?propertyModelId=${propertyModelId}`,
                            // imageLayerValid = me.getImageLayerValid(data),
                            fileUploads = grid.query('fileuploadv2'),
                            result = {
                                "templateCode": templateCode,
                                "outputFormat": outputFormat,
                                "layerProcessParams": container.getLayerProcessParams(data),
                            }

                        fileUploads.forEach(item => {
                            !item.isValid() && (isValid = item.isValid());
                        })

                        if (isValid) {
                            JSAjaxRequest(url, 'POST', true, result, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        var data = responseText.data,
                                            {exceptionInfo} = data;

                                        if (data.success) {
                                            window.open(imageServer + data['fileName']);
                                        } else {
                                            Ext.Msg.alert('提示', exceptionInfo['message']);
                                        }
                                        // win.close();
                                    }
                                }
                            }, true);
                        }
                    }
                }
            },
        }).show();
    },

    // 检查数据是否完备
    getCheckData: function (data) {
        var resultArray = [];

        data.forEach(item => {
            const type = item['type'],
                typeGather = {
                    IMAGE: function () {
                        var imageSource = item['imageSource'],
                            imagePipeline = item['imagePipeline'],
                            result = false;
                        if (Ext.Object.isEmpty(imageSource) && Ext.Object.isEmpty(imagePipeline)) {
                            result = true;
                        }
                        return result;
                    }(),
                    MASK: function () {
                        var visible = item['visible'],
                            result = false;
                        if (Ext.Object.isEmpty(visible)) {
                            result = true;
                        }
                        return result;
                    }(),
                    COLOR: function () {
                        var color = item['color'],
                            result = false;
                        if (Ext.Object.isEmpty(color)) {
                            result = true;
                        }
                        return result;
                    }(),
                },
                itemResult = typeGather[type];//为true 就是未完备

            resultArray.push(itemResult);
        })

        return resultArray.every(function (element) {
            return element === false;
        });
    },

    getFormatDuration: function (milliseconds) {
        // 计算各个时间单位
        const hours = Math.floor(milliseconds / (1000 * 60 * 60));
        milliseconds %= (1000 * 60 * 60);
        const minutes = Math.floor(milliseconds / (1000 * 60));
        milliseconds %= (1000 * 60);
        const seconds = Math.floor(milliseconds / 1000);
        const remainingMilliseconds = milliseconds % 1000;

        // 构建结果数组
        const parts = [];
        if (hours > 0) {
            parts.push(`${hours}h`);
        }
        if (minutes > 0) {
            parts.push(`${minutes}m`);
        }
        if (seconds > 0) {
            parts.push(`${seconds}s`);
        }
        if (remainingMilliseconds > 0) {
            parts.push(`${remainingMilliseconds}ms`);
        }

        // 如果没有任何时间单位, 返回 "0毫秒"
        return parts.length > 0 ? parts.join(' ') : '0ms';
    },

    /**
     * 转换时间格式
     * @param time 时间
     */
    getEndTime: function (time) {
        if (!time) {
            return '未查询到信息 '
        }
        return Ext.Date.format(new Date(+time), 'Y-m-d H:i:s')
    },

    // 创建查看mock记录
    createMockRecord: function (id) {
        var controller = this,
            store = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.MockRecordStore', {
                params: {
                    filter: Ext.JSON.encode([{
                        name: 'configId',
                        type: 'string',
                        value: id
                    }])
                }
            });

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            width: 1000,
            height: 700,
            title: i18n.getKey('查看mock记录'),
            items: [
                {
                    xtype: 'grid',
                    itemId: 'document',
                    name: 'document',
                    store: store,
                    columns: [
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('id'),
                            width: 120,
                            dataIndex: '_id',
                            getDisplayName: function (value, metaData, record) {
                                metaData.tdAttr = 'data-qtip="查看该记录数据"';
                                return JSCreateHyperLink(value);
                            },
                            clickHandler: function (value, metadata, record) {
                                console.log(record.data);
                                return JSShowJsonDataV2(record.data, '查看记录数据');
                            },
                        },
                        {
                            xtype: 'imagecolumn',
                            dataIndex: 'fileName',
                            width: 120,
                            text: i18n.getKey('预览图'),
                            //订单的缩略图特殊位置
                            buildUrl: function (value, metadata, record) {
                                return imageServer + value;
                            },
                            //订单的缩略图特殊位置
                            buildPreUrl: function (value, metadata, record) {
                                return imageServer + value;
                            },
                            buildTitle: function (value, metadata, record) {
                                var imageName = record.get('configId');
                                return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                            },
                        },
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('状态'),
                            width: 100,
                            dataIndex: 'status',
                            getDisplayName: function (value) {
                                var valueGather = {
                                        SUCCESS: {
                                            color: 'green',
                                            text: i18n.getKey('生成成功')
                                        },
                                        FAILURE: {
                                            color: 'red',
                                            text: i18n.getKey('生成失败')
                                        },
                                        RUNNING: {
                                            color: 'grey',
                                            text: i18n.getKey('生成中')
                                        },
                                        WAITING: {
                                            color: 'blue',
                                            text: i18n.getKey('等待中')
                                        },
                                    },
                                    {color, text} = valueGather[value],
                                    extraValue = value === 'FAILURE' ? '  <a href style="color: blue">查看</a>' : ''
                                return JSCreateFont(color, true, text + extraValue);
                            },
                            clickHandler: function (value, metadata, record) {
                                var error = record.get('error');
                                return JSShowJsonDataV2(error, '错误信息');
                            },
                        },
                        {
                            text: i18n.getKey('创建时间'),
                            width: 180,
                            dataIndex: 'createdDate',
                            renderer: function (value) {
                                return controller.getEndTime(value);
                            }
                        },
                        {
                            text: i18n.getKey('耗时'),
                            width: 200,
                            dataIndex: 'datas',
                            sortable: false,
                            renderer: function (value) {
                                var {taskCost, buildRequestCost, executeMockupCost} = value,
                                    result = [
                                        {
                                            title: '任务总耗时',
                                            value: controller.getFormatDuration(taskCost)
                                        },
                                        {
                                            title: '组建参数耗时',
                                            value: controller.getFormatDuration(buildRequestCost)
                                        },
                                        {
                                            title: '请求服务耗时',
                                            value: controller.getFormatDuration(executeMockupCost)
                                        }
                                    ]
                                return JSCreateHTMLTable(result);
                            }
                        },
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('表达式计算上下文'),
                            width: 150,
                            dataIndex: 'datas',
                            getDisplayName: function (value) {
                                return JSCreateHyperLink('查看');
                            },
                            clickHandler: function (value, metadata, record) {
                                var {calcContext} = value;
                                return JSShowJsonDataV2(calcContext, '表达式计算上下文');
                            },
                        },
                        {
                            xtype: 'atagcolumn',
                            text: i18n.getKey('属性上下文'),
                            flex: 1,
                            dataIndex: 'datas',
                            getDisplayName: function (value) {
                                return JSCreateHyperLink('查看');
                            },
                            clickHandler: function (value, metadata, record) {
                                var {attributeContext} = value;

                                return JSShowJsonDataV2(attributeContext, '属性上下文');
                            },
                        },
                    ],
                    bbar: {
                        xtype: 'pagingtoolbar',
                        store: store,
                        displayInfo: true, // 是否 ? 示， 分 ? 信息
                        displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                        emptyMsg: i18n.getKey('noData')
                    }
                }
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    hidden: true
                },
                cancelBtnCfg: {
                    iconCls: 'icon_agree',
                    text: i18n.getKey('confirm'),
                }
            },
        }).show();
    },

    getTestResult: function (productMockUpId, propertyModelId, productConfigMockupId) {
        var url = adminPath + `api/mockupGenerateConfigs/test/${productMockUpId}?propertyModelId=${propertyModelId}&productConfigMockupId=${productConfigMockupId}`,
            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller');

        return controller.getQuery(url);
    },

    filterLayerFillConfigs: function (mainLayer, copyLayer) {
        mainLayer.forEach((mainItem, index) => {
            var mainCode = mainItem['code'],
                mainType = mainItem['type'];
            copyLayer.forEach(copyItem => {
                var copyCode = copyItem['code'],
                    copyType = copyItem['type'];
                if (mainCode === copyCode && mainType === copyType) {
                    mainLayer[index] = copyItem;
                }
            })
        })

        return mainLayer;
    },

    getCopyFilterLayerOutData: function (originData, formData) {
        var me = this,
            result = Ext.clone(formData),
            {isCopyLayoutConfig} = formData,
            {isCopy} = isCopyLayoutConfig,
            formLayer = formData['layerFillConfigs'],
            originLayer = originData['layerFillConfigs'];

        if (isCopy) {
            formLayer.forEach(item => {
                delete item._id;
            })
            originLayer.forEach(item => {
                delete item._id;
            })

            result['layerFillConfigs'] = me.filterLayerFillConfigs(formData['layerFillConfigs'], originData['layerFillConfigs']);
        }

        return result;
    },

    setLayersFillConfigs: function (layers, value, comp) {
        var me = this,
            form = comp.ownerCt,
            layersComp = form.getComponent('layerFillConfigs'),
            formData = form.diyGetValue(),
            layersData = me.getCopyFilterLayerOutData(value, formData),
            setData = layersData['layerFillConfigs'];

        layersComp.diySetValue(setData.length ? setData : layers);
    },

    createCopyMockUpLayoutWindow: function (value, gridStore) {
        var controller = this,
            store = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.MockuptemplateLayersStore');

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('拷贝_mockup'),
            width: 1000,
            height: 700,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                    },
                    layout: 'vbox',
                    //搜索出对应code的数据
                    searchTemplateCode: function (code) {
                        const url = mockupPath + 'api/mockupTemplates/' + code,
                            queryData = controller.getQuery(url);

                        return queryData;
                    },
                    //对比图层数据 并对不符合的数据打上标签
                    compareLayerData: function (templateData, configData) {
                        var me = this,
                            commonArray = [], // 公共数据
                            signArray = [], // 有差异的数据
                            addArray = [],  // 新增的数据
                            layers = templateData['layers'] || [],
                            layerFillConfigs = configData['layerFillConfigs'] || [],
                            controller = Ext.create('CGP.product.view.productconfig.productmockupconfig.controller.Controller'),
                            id = JSGetQueryString('id'),
                            typeGather = {
                                IMAGE: 'com.qpp.cgp.domain.product.config.mockup.layer.ImageLayerFillConfig',
                                MASK: 'com.qpp.cgp.domain.product.config.mockup.layer.MaskLayerFillConfig',
                                COLOR: 'com.qpp.cgp.domain.product.config.mockup.layer.ColorLayerFillConfig',
                            }

                        layerFillConfigs.forEach(configItem => {
                            var configCode = configItem.code,
                                configType = configItem.type,
                                layersItem = null,
                                foundInLayers = layers.find((templateItem) => {
                                    if (templateItem.code === configCode) {
                                        layersItem = templateItem;
                                    }
                                    return templateItem.code === configCode;
                                });

                            if (foundInLayers) {
                                if (['IMAGE'].includes(configType)) {
                                    var {imageHeight, imageWidth} = layersItem;

                                    configItem['imageHeight'] = imageHeight;
                                    configItem['imageWidth'] = imageWidth;
                                }
                                commonArray.push(configItem);
                            } else {
                                signArray.push(configItem);
                            }
                        });

                        layers.forEach(templateItem => {
                            const templateCode = templateItem.code,
                                foundInConfigs = layerFillConfigs.find(configItem => configItem.code === templateCode);

                            if (!foundInConfigs) {
                                addArray.push(templateItem);
                            }
                        });

                        // 打上建议删除的标签
                        signArray.forEach(item => {
                            item['isDelete'] = true;
                        })

                        addArray.forEach(item => {
                            const url = adminPath + `api/mockupLayerFillConfigs`,
                                type = item['type'];
                            item['clazz'] = typeGather[type];
                            item['mockupGenerateConfigId'] = id;
                            controller.editQuery(url, item, false, false);
                        })

                        return Ext.Array.merge(commonArray, signArray, addArray);
                    },
                    diyGetValue: function () {
                        const me = this,
                            result = {},
                            form = me,
                            items = form.items.items;
                        items.forEach(item => {
                            const {name, itemId} = item;
                            if (name) {
                                result[itemId] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                            }
                        })
                        return result;
                    },
                    diySetValue: function (data) {
                        const me = this,
                            form = me,
                            cloneData = Ext.clone(data),
                            code = cloneData['templateCode'],
                            templateData = me.searchTemplateCode(code),
                            items = form.items.items;

                        // 对比原模板数据查漏补缺
                        cloneData['previewUrl'] = templateData['previewUrl'];
                        cloneData['layerFillConfigs'] = me.compareLayerData(templateData, cloneData);
                        cloneData['templateCode'] = templateData;

                        if (cloneData) {
                            items.forEach(item => {
                                const {itemId, name} = item;
                                if (name) {
                                    item.diySetValue ? item.diySetValue(cloneData[itemId]) : item.setValue(cloneData[itemId]);
                                }
                            })
                        }
                    },
                    createLayersConfig: function () {
                        var me = this;
                        me.add({
                            xtype: 'create_layers_config',
                            name: 'layerFillConfigs',
                            itemId: 'layerFillConfigs',
                            margin: '20 30 20 30',
                            layerType: 'layerConfig',
                            width: '100%',
                            topForm: me,
                        })
                    },
                    items: [
                        {
                            xtype: 'combo',
                            name: 'draft',
                            itemId: 'draft',
                            editable: false,
                            allowBlank: false,
                            store: Ext.create('Ext.data.Store', {
                                fields: ['value', 'display'],
                                data: [
                                    {
                                        value: true,
                                        display: i18n.getKey('草稿')
                                    },
                                    {
                                        value: false,
                                        display: i18n.getKey('完备')
                                    }
                                ]
                            }),
                            valueField: 'value',
                            displayField: 'display',
                            value: true,
                            hidden: true,
                            fieldLabel: i18n.getKey('状态'),
                        },
                        {
                            xtype: 'gridcombo',
                            itemId: 'templateCode',
                            name: 'templateCode',
                            multiSelect: false,
                            allowBlank: false,
                            editable: false,
                            fieldLabel: i18n.getKey('模板'),
                            displayField: 'code',
                            valueField: 'code',
                            store: store,
                            layers: null,
                            matchFieldWidth: false,
                            diyGetValue: function () {
                                var me = this,
                                    result = null;

                                Object.values(me.getValue()).forEach(item => {
                                    result = item['code']
                                })
                                return result
                            },
                            diySetValue: function (data) {
                                const me = this;

                                if (data) {
                                    me.setValue(data);
                                    // me.setInitialKeyValues('code', [data]);
                                } else {
                                    me.setReadOnly(false);
                                    me.setFieldStyle('background-color: white');
                                    Ext.Msg.alert('提示', '后台未查询到对应的mockup模板!');
                                }
                            },
                            filterCfg: {
                                layout: {
                                    type: 'column'
                                },
                                defaults: {
                                    margin: '5 0 5 0',
                                    isLike: false,
                                },
                                items: [
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('code'),
                                        name: 'code',
                                        itemId: 'code',
                                    },
                                ]
                            },
                            gridCfg: {
                                store: store,
                                height: 500,
                                autoScroll: true,
                                width: 600,
                                columns: [
                                    {
                                        xtype: 'imagecolumn',
                                        dataIndex: 'previewUrl',
                                        width: 250,
                                        text: i18n.getKey('预览图'),
                                        //订单的缩略图特殊位置
                                        buildUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        //订单的缩略图特殊位置
                                        buildPreUrl: function (value, metadata, record) {
                                            return imageServer + controller.extractFileName(value);
                                        },
                                        buildTitle: function (value, metadata, record) {
                                            var imageName = record.get('code');
                                            return i18n.getKey('查看') + ` < ${imageName} > ` + i18n.getKey('预览图');
                                        },
                                    },
                                    {
                                        text: i18n.getKey('code'),
                                        flex: 1,
                                        dataIndex: 'code',
                                    },
                                ],
                                bbar: Ext.create('Ext.PagingToolbar', {
                                    store: store,
                                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                    emptyMsg: i18n.getKey('noData')
                                })
                            },
                            listeners: {
                                change: function (comp, newValue, oldValue) {
                                    if (!Ext.isEmpty(newValue)) {
                                        const form = comp.ownerCt,
                                            layersComp = form.getComponent('layerFillConfigs'),
                                            isCopyLayoutConfig = form.getComponent('isCopyLayoutConfig'),
                                            isCopy = isCopyLayoutConfig.getValue(),
                                            previewUrlComp = form.getComponent('previewUrl'),
                                            newData = Object.values(newValue)[0],
                                            {previewUrl, layers, code} = newData;

                                        layersComp.layers = layers;
                                        if (oldValue) {
                                            var oldData = Object.values(oldValue)[0],
                                                oldCode = oldData['code'];

                                            if (code !== oldCode) {
                                                layersComp.diySetValue(layers);
                                                isCopy && controller.setLayersFillConfigs(layers, value, comp);
                                                previewUrlComp.diySetValue(previewUrl);
                                            }
                                        } else {
                                            layersComp.diySetValue(layers);
                                            previewUrlComp.diySetValue(previewUrl);
                                        }
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'fieldcontainer',
                            fieldLabel: i18n.getKey('预览图'),
                            name: 'previewUrl',
                            itemId: 'previewUrl',
                            border: 1,
                            hidden: true,
                            width: '100%',
                            extractFileName: function (url) {
                                // 从最后一个斜杠（/）的索引位置开始提取文件名
                                var fileName = url.substring(url.lastIndexOf('/') + 1);
                                return fileName;
                            },
                            diySetValue: function (url) {
                                var me = this,
                                    src = imageServer + me.extractFileName(url);

                                me.url = me.extractFileName(url);
                                me.removeAll();
                                me.setVisible(true);

                                me.add({
                                    xtype: 'imagecomponent',
                                    autoEl: 'div',
                                    name: 'previewUrl',
                                    itemId: 'previewUrl',
                                    width: 200,
                                    height: 200,
                                    imgCls: 'imgAutoSize',
                                    src: src,
                                    listeners: {
                                        afterrender: function (view) {
                                            Ext.create('Ext.ux.window.ImageViewer', {
                                                previewUrl: src,
                                                actionItem: view.el.dom.id,
                                                winConfig: {
                                                    title: '查看_预览图'
                                                },
                                            })
                                        }
                                    }
                                });
                            },
                            diyGetValue: function () {
                                var me = this;

                                return me.url;
                            },
                            items: []
                        },
                        {
                            xtype: 'radiogroup',
                            fieldLabel: i18n.getKey('拷贝图层配置'),
                            labelWidth: 120,
                            name: 'isCopyLayoutConfig',
                            itemId: 'isCopyLayoutConfig',
                            defaults: {
                                margin: '0 50 0 0'
                            },
                            items: [
                                {
                                    boxLabel: '是',
                                    name: 'isCopy',
                                    checked: true,
                                    inputValue: true
                                },
                                {
                                    boxLabel: '否',
                                    name: 'isCopy',
                                    inputValue: false,
                                }
                            ],
                            listeners: {
                                change: function (radioGroup, newValue, oldValue, eOpts) {
                                    var form = radioGroup.ownerCt,
                                        {isCopy} = newValue,
                                        layerFillConfigs = form.getComponent('layerFillConfigs'),
                                        layers = layerFillConfigs['layers'];

                                    if (layers) {
                                        if (isCopy) {
                                            controller.setLayersFillConfigs(layers, value, layerFillConfigs)
                                        } else {
                                            layerFillConfigs.diySetValue(layers);
                                        }
                                    }
                                }
                            }
                        },
                    ],
                    listeners: {
                        afterrender: function (form) {
                            form.createLayersConfig();
                            form.diySetValue(value);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            layerFillConfigs = form.getComponent('layerFillConfigs'),
                            result = form.diyGetValue(),
                            formData = Ext.clone(result),
                            url = adminPath + 'api/mockupGenerateConfigs'

                        if (form.isValid()) {
                            delete value._id;
                            result = controller.getCopyFilterLayerOutData(value, formData);
                            var postData = Ext.Object.merge(value, result)

                            layerFillConfigs.diySetValue(postData['layerFillConfigs']);
                            // 默认设置为草稿
                            postData['draft'] = true;
                            controller.asyncEditQuery(url, postData, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        const data = responseText.data;
                                        win.close();
                                        gridStore.load();
                                    }
                                }
                            })
                        }
                    }
                }
            },
        }).show();
    },

    createMockUpConfigWindow: function (selectedRecord, store, productConfigMockupId) {
        var controller = this,
            productStore = Ext.create('CGP.common.store.CommonProductStore', {
                params: {
                    filter: Ext.JSON.encode([
                        {
                            name: "mainCategory.website.id",
                            type: "number",
                            value: 11,
                        },
                    ])
                },
                sorters: [{
                    property: 'id',
                    direction: 'DESC'
                }],
            });

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('拷贝_mockup配置'),
            width: 400,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                    },
                    layout: 'vbox',
                    items: [
                        {
                            xtype: 'gridcombo',
                            name: 'productId',
                            itemId: 'productId',
                            editable: false,
                            allowBlank: false,
                            multiSelect: false,
                            matchFieldWidth: false,
                            fieldLabel: i18n.getKey('选择产品'),
                            displayField: 'name',
                            valueField: 'id',
                            store: productStore,
                            diyGetValue: function () {
                                const me = this,
                                    result = [];

                                Object.values(me.getValue()).forEach(item => {
                                    result.push(item['id'])
                                })
                                return result
                            },
                            filterCfg: {
                                layout: {
                                    type: 'column'
                                },
                                defaults: {
                                    margin: '5 0 5 0',
                                    isLike: false,
                                },
                                items: [
                                    {
                                        xtype: 'numberfield',
                                        fieldLabel: i18n.getKey('id'),
                                        isLock: false,
                                        name: 'id',
                                        itemId: 'id',
                                    },
                                    {
                                        xtype: 'textfield',
                                        fieldLabel: i18n.getKey('type'),
                                        isLock: false,
                                        name: 'type',
                                        itemId: 'type',
                                    },
                                ]
                            },
                            gridCfg: {
                                store: productStore,
                                height: 350,
                                autoScroll: true,
                                width: 800,
                                columns: [
                                    {
                                        text: i18n.getKey('id'),
                                        width: 150,
                                        dataIndex: 'id',
                                        renderer: function (value, metadata, record) {
                                            var mode = record.get('mode');
                                            var modeResource = {'TEST': '测试', 'RELEASE': '正式'};
                                            return value + '<' + '<text style="color: red">' + modeResource[mode] + '</text>' + '>';
                                        }
                                    },
                                    {
                                        text: i18n.getKey('name'),
                                        flex: 1,
                                        dataIndex: 'name',
                                    },
                                    {
                                        text: i18n.getKey('配置类型'),
                                        width: 250,
                                        dataIndex: 'type',
                                    }
                                ],
                                bbar: Ext.create('Ext.PagingToolbar', {
                                    store: productStore,
                                    displayInfo: true, // 是否 ? 示， 分 ? 信息
                                    displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                    emptyMsg: i18n.getKey('noData')
                                })
                            },
                            listeners: {
                                change: function (comp) {
                                    var form = comp.ownerCt,
                                        productId = comp.diyGetValue()[0],
                                        mockUpConfig = form.getComponent('mockUpConfigId'),
                                        versionedAttributeId = form.getComponent('versionedAttributeId'),
                                        versionedAttributeStore = Ext.create('CGP.productattributeversion.store.ProductAttributeVersionStore', {
                                            params: {
                                                filter: Ext.JSON.encode([{
                                                    "name": "product._id",
                                                    "value": productId,
                                                    "type": "number"
                                                }])
                                            }
                                        });

                                    versionedAttributeId && form.remove(versionedAttributeId);
                                    mockUpConfig && form.remove(mockUpConfig);

                                    form.add({
                                        xtype: 'gridcombo',
                                        name: 'versionedAttributeId',
                                        itemId: 'versionedAttributeId',
                                        editable: false,
                                        allowBlank: false,
                                        multiSelect: false,
                                        matchFieldWidth: false,
                                        fieldLabel: i18n.getKey('选择属性版本'),
                                        displayField: '_id',
                                        valueField: '_id',
                                        store: versionedAttributeStore,
                                        diyGetValue: function () {
                                            const me = this,
                                                result = [];

                                            Object.values(me.getValue()).forEach(item => {
                                                result.push(item['_id'])
                                            })
                                            return result
                                        },
                                        filterCfg: {
                                            layout: {
                                                type: 'column'
                                            },
                                            defaults: {
                                                margin: '5 0 5 0',
                                                isLike: false,
                                            },
                                            items: [
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: i18n.getKey('id'),
                                                    isLock: false,
                                                    name: '_id',
                                                    itemId: '_id',
                                                },
                                                {
                                                    xtype: 'textfield',
                                                    fieldLabel: i18n.getKey('remark'),
                                                    isLock: false,
                                                    name: 'remark',
                                                    itemId: 'remark',
                                                },
                                            ]
                                        },
                                        gridCfg: {
                                            store: versionedAttributeStore,
                                            height: 350,
                                            autoScroll: true,
                                            width: 800,
                                            columns: [
                                                {
                                                    text: i18n.getKey('id'),
                                                    width: 120,
                                                    dataIndex: '_id',
                                                },
                                                {
                                                    text: i18n.getKey('remark'),
                                                    flex: 1,
                                                    dataIndex: 'remark',
                                                },
                                                {
                                                    text: i18n.getKey('status'),
                                                    width: 250,
                                                    dataIndex: 'status',
                                                    renderer: function (value, metadata, record) {
                                                        const statusGather = {
                                                                DRAFT: {
                                                                    color: 'orange',
                                                                    text: '草稿'
                                                                },
                                                                TEST: {
                                                                    color: 'red',
                                                                    text: '测试'
                                                                },
                                                                RELEASE: {
                                                                    color: 'green',
                                                                    text: '上线'
                                                                },
                                                            },
                                                            {text, color} = statusGather[value];

                                                        return JSCreateFont(color, true, text);
                                                    }
                                                }
                                            ],
                                            bbar: Ext.create('Ext.PagingToolbar', {
                                                store: versionedAttributeStore,
                                                displayInfo: true, // 是否 ? 示， 分 ? 信息
                                                displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                                emptyMsg: i18n.getKey('noData')
                                            })
                                        },
                                        listeners: {
                                            change: function (comp) {
                                                var form = comp.ownerCt,
                                                    versionedAttributeId = comp.diyGetValue()[0],
                                                    mockUpConfig = form.getComponent('mockUpConfigId'),
                                                    url = adminPath + `api/productConfigs/products/${productId}`,
                                                    productConfigData = controller.getQuery(url),
                                                    productConfigId = productConfigData['id'],
                                                    mockUpTemplateStore = Ext.create('CGP.product.view.productconfig.productmockupconfig.store.MockuptemplateStore', {
                                                        params: {
                                                            filter: Ext.JSON.encode([
                                                                {
                                                                    "name": "versionedAttribute._id",
                                                                    "operator": "exactMatch",
                                                                    "value": versionedAttributeId,
                                                                    "type": "string"
                                                                },
                                                                {
                                                                    "name": "productConfigId",
                                                                    "operator": "exactMatch",
                                                                    "value": productConfigId,
                                                                    "type": "number"
                                                                }
                                                            ])
                                                        }
                                                    });

                                                mockUpConfig && form.remove(mockUpConfig);

                                                form.add({
                                                    xtype: 'gridcombo',
                                                    name: 'mockUpConfigId',
                                                    itemId: 'mockUpConfigId',
                                                    editable: false,
                                                    allowBlank: false,
                                                    multiSelect: false,
                                                    matchFieldWidth: false,
                                                    fieldLabel: i18n.getKey('选择mockUp配置'),
                                                    displayField: 'id',
                                                    valueField: 'id',
                                                    labelWidth: 120,
                                                    store: mockUpTemplateStore,
                                                    diyGetValue: function () {
                                                        const me = this,
                                                            result = [];

                                                        Object.values(me.getValue()).forEach(item => {
                                                            result.push(item['id'])
                                                        })
                                                        return result
                                                    },
                                                    filterCfg: {
                                                        layout: {
                                                            type: 'column'
                                                        },
                                                        defaults: {
                                                            margin: '5 0 5 0',
                                                            isLike: false,
                                                        },
                                                        items: [
                                                            {
                                                                xtype: 'numberfield',
                                                                fieldLabel: i18n.getKey('id'),
                                                                isLock: false,
                                                                name: 'id',
                                                                itemId: 'id',
                                                            },
                                                            {
                                                                xtype: 'combo',
                                                                fieldLabel: i18n.getKey('status'),
                                                                isLock: false,
                                                                name: 'status',
                                                                itemId: 'status',
                                                                displayField: 'displayName',
                                                                valueField: 'value',
                                                                store: {
                                                                    fields: [
                                                                        {
                                                                            name: 'value',
                                                                            type: 'string'
                                                                        },
                                                                        {
                                                                            name: 'displayName',
                                                                            type: 'string'
                                                                        }
                                                                    ],
                                                                    data: [
                                                                        {
                                                                            value: 1,
                                                                            displayName: i18n.getKey('草稿')
                                                                        },
                                                                        {
                                                                            value: 2,
                                                                            displayName: i18n.getKey('测试')
                                                                        },
                                                                        {
                                                                            value: 3,
                                                                            displayName: i18n.getKey('上线')
                                                                        },
                                                                    ]
                                                                },
                                                            },
                                                        ]
                                                    },
                                                    gridCfg: {
                                                        store: mockUpTemplateStore,
                                                        height: 350,
                                                        autoScroll: true,
                                                        width: 800,
                                                        columns: [
                                                            {
                                                                text: i18n.getKey('id'),
                                                                width: 120,
                                                                dataIndex: 'id',
                                                            },
                                                            {
                                                                text: i18n.getKey('status'),
                                                                width: 200,
                                                                dataIndex: 'status',
                                                                renderer: function (value, metadata, record) {
                                                                    var statusGather = {
                                                                        1: '草稿',
                                                                        2: '测试',
                                                                        3: '上线'
                                                                    }
                                                                    return statusGather[value || 1];
                                                                }
                                                            },
                                                            {
                                                                text: i18n.getKey('配置版本'),
                                                                flex: 1,
                                                                dataIndex: 'configVersion',
                                                            },
                                                        ],
                                                        bbar: Ext.create('Ext.PagingToolbar', {
                                                            store: mockUpTemplateStore,
                                                            displayInfo: true, // 是否 ? 示， 分 ? 信息
                                                            displayMsg: 'Displaying {0} - {1} of {2}', //?示的分?信息
                                                            emptyMsg: i18n.getKey('noData')
                                                        })
                                                    },
                                                })
                                            }
                                        }
                                    })
                                }
                            }
                        },
                    ],
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            getValue = form.getValues(),
                            {mockUpConfigId} = getValue,
                            url = adminPath + `api/productConfigMockups/${mockUpConfigId[0]}/copyTemplateTo/${productConfigMockupId}`,
                            result = {
                                mockupGenerateConfigIds: []
                            }

                        console.log(url)
                        controller.asyncEditQuery(url, result, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    var data = responseText.data;
                                    console.log(data);
                                    store.load();
                                    win.close();
                                }
                            }
                        })
                    }
                }
            },
        }).show();
    },

    createSelectCopyWay: function (selectedRecord, store, productConfigMockupId) {
        var controller = this;

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('选择拷贝方式'),
            width: 500,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                    },
                    layout: 'vbox',
                    items: [
                        {
                            xtype: 'radiogroup',
                            width: 400,
                            colspan: 2,
                            allowBlank: false,
                            fieldLabel: i18n.getKey('选择拷贝方式'),
                            name: 'copyWay',
                            itemId: 'copyWay',
                            items: [
                                {
                                    boxLabel: 'MockUp模板',
                                    name: 'copyWay',
                                    inputValue: 'mockUpLayout',
                                    checked: true
                                },
                                {
                                    boxLabel: 'MockUp配置',
                                    name: 'copyWay',
                                    inputValue: 'mockUpConfig'
                                }
                            ],
                        }
                    ],
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            result = null,
                            form = win.getComponent('form'),
                            values = form.getValues(),
                            {copyWay} = values,
                            selectGather = {
                                mockUpLayout: function () {
                                    if (selectedRecord.length === 1) {
                                        selectedRecord.forEach(item => {
                                            result = item.data;
                                        })

                                        controller.createCopyMockUpLayoutWindow(result, store);
                                    } else {
                                        Ext.Msg.alert('提示', '请选择一条需拷贝数据!');
                                    }
                                },
                                mockUpConfig: function () {
                                    controller.createMockUpConfigWindow(selectedRecord, store, productConfigMockupId);
                                }
                            }

                        selectGather[copyWay]();
                        win.close();
                    }
                }
            },
        }).show();
    },

    createGetOptimumValueWin: function (placeholderWidthHeight, callBack) {
        var controller = this,
            {placeholderHeight, placeholderWidth} = placeholderWidthHeight;

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('计算最佳值'),
            width: 400,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                    },
                    layout: 'vbox',
                    items: [
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('placeholderWidth'),
                            name: 'placeholderWidth',
                            itemId: 'placeholderWidth',
                            labelWidth: 120,
                            value: placeholderWidth,
                        },
                        {
                            xtype: 'displayfield',
                            fieldLabel: i18n.getKey('placeholderHeight'),
                            name: 'placeholderHeight',
                            itemId: 'placeholderHeight',
                            labelWidth: 120,
                            value: placeholderHeight,
                        },
                        {
                            xtype: 'numberfield',
                            fieldLabel: i18n.getKey('pcWidth'),
                            allowBlank: true,
                            name: 'pcWidth',
                            itemId: 'pcWidth',
                            tipInfo: '选填,为空时默认获取所选mvt作为参数!',
                        },
                        {
                            xtype: 'numberfield',
                            fieldLabel: i18n.getKey('pcHeight'),
                            allowBlank: true,
                            name: 'pcHeight',
                            itemId: 'pcHeight',
                            tipInfo: '选填,为空时默认获取所选mvt作为参数!',
                        },
                    ],
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            getValue = form.getValues(),
                            url = adminPath + 'api/mockupGenerateConfigs/calculateScale',
                            result = Ext.Object.merge(getValue, placeholderWidthHeight);

                        controller.asyncEditQuery(url, result, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    var {scale} = responseText.data;
                                    callBack && callBack(scale);
                                    win.close();
                                }
                            }
                        }, false)
                    }
                }
            },
        }).show();
    },

    creatGetPropertyModelIdWin: function (mockupGenerateConfigId, propertyModelId, layoutsData) {
        var controller = this;
        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('测试Layouts执行条件'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                    },
                    layout: 'vbox',
                    items: [
                        {
                            xtype: 'textfield',
                            margin: '10 25 5 25',
                            fieldLabel: i18n.getKey('propertyModelId'),
                            name: 'propertyModelId',
                            itemId: 'propertyModelId',
                            allowBlank: false,
                            value: propertyModelId
                        },
                    ]
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            formData = form.getValues();

                        if (form.isValid()) {
                            win.close();
                            const {propertyModelId} = formData,
                                url = adminPath + `api/mockupLayerFillConfigs/test?propertyModelId=${propertyModelId}`;

                            controller.asyncEditQuery(url, layoutsData, false, function (require, success, response) {
                                if (success) {
                                    var responseText = Ext.JSON.decode(response.responseText);
                                    if (responseText.success) {
                                        controller.createTestLayoutsConditionWin(responseText.data);
                                    }
                                }
                            }, false)
                        }
                    }
                }
            },
        }).show();
    },

    createTestLayoutsConditionWin: function (data) {
        var controller = this,
            result = data.map(function (item) {
                var {layerFillConfig, isEffective} = item;
                layerFillConfig['isEffective'] = isEffective;
                return layerFillConfig;
            })

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            // modal: true,
            constrain: true,
            title: i18n.getKey('测试Layouts执行条件'),
            width: 1200,
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    layout: 'fit',
                    items: [
                        {
                            xtype: 'create_layers_config',
                            name: 'layers',
                            itemId: 'layers',
                            margin: '20 30 20 30',
                            layerType: 'layerConfig',
                            width: '100%',
                            readOnly: true,
                            isTest: true,
                            listeners: {
                                afterrender: function (comp) {
                                    comp.diySetValue(result);
                                }
                            }
                        },
                    ],
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt;
                        win.close();
                    }
                }
            },
        }).show();
    },

    createEditPCOperatorsWin: function (originData, mvtId, callBack) {
        var controller = this,
            data = Ext.clone(originData),
            isEdit = !!data;

        return Ext.create('Ext.window.Window', {
            layout: 'fit',
            modal: true,
            constrain: true,
            title: i18n.getKey('PC数据处理'),
            items: [
                {
                    xtype: 'errorstrickform',
                    itemId: 'form',
                    defaults: {
                        margin: '10 25 5 25',
                        allowBank: true
                    },
                    layout: 'vbox',
                    diyGetValue: function () {
                        var me = this,
                            sequence = me.getComponent('sequence'),
                            createChangeCombo = me.getComponent('createChangeCombo'),
                            sequenceValue = sequence.getValue(),
                            pcData = createChangeCombo.getValue();

                        return Ext.Object.merge(pcData, {
                            sequence: sequenceValue
                        });
                    },
                    diySetValue: function (data) {
                        var me = this,
                            sequence = me.getComponent('sequence'),
                            createChangeCombo = me.getComponent('createChangeCombo');

                        sequence.setValue(data['sequence']);
                        createChangeCombo.diySetValue(data);
                    },
                    items: [
                        {
                            xtype: 'numberfield',
                            name: 'sequence',
                            itemId: 'sequence',
                            allowBlank: false,
                            width: 430,
                            minValue: 1,
                            fieldLabel: i18n.getKey('执行序号'),
                        },
                        {
                            xtype: 'createChangeCombo',
                            itemId: 'createChangeCombo',
                            // 内部combo的配置
                            width: 430,
                            defaults: {
                                margin: '5 0',
                                width: '100%',
                                flex: 1,
                                allowBlank: false,
                            },
                            // combo内的组件
                            comboCfg: {
                                fieldLabel: i18n.getKey('PC处理策略'),
                                name: 'clazz',
                                itemId: 'clazz',
                                valueField: 'key',
                                displayField: 'value',
                                value: 'com.qpp.cgp.domain.image.generate.PcTagOperator',
                                matchFieldWidth: true,
                                store: {
                                    fields: ['key', 'value'],
                                    data: [
                                        {
                                            key: 'com.qpp.cgp.domain.image.generate.PcTagOperator',
                                            value: 'Tag过滤',
                                        },
                                        {
                                            key: 'com.qpp.cgp.domain.image.generate.JsonFilterOperator',
                                            value: 'Json过滤',
                                        },
                                    ]
                                }
                            },
                            // 所有使用的组件
                            componentCfg: {
                                id: {
                                    xtype: 'textfield',
                                    name: 'id',
                                    itemId: 'id',
                                    hidden: true,
                                    value: JSGetUUID(),
                                    fieldLabel: i18n.getKey('id'),
                                },
                                /*clazz: {
                                    xtype: 'textfield',
                                    name: 'clazz',
                                    itemId: 'clazz',
                                    hidden: true,
                                    fieldLabel: i18n.getKey('clazz'),
                                },*/
                                tags: {
                                    xtype: 'tags_field',
                                    name: 'tags',
                                    itemId: 'tags',
                                    allowChangSort: true,
                                    isFormField: true,
                                    multiSelect: true,
                                    resultType: 'Array',
                                },
                                selector: {
                                    xtype: 'jsonpathselector',
                                    name: 'selector',
                                    itemId: 'selector',
                                    editable: false,
                                    valueField: 'value',
                                    displayField: 'display',
                                    fieldLabel: i18n.getKey('selector'),
                                    rawData: null,
                                    rootName: 'layers',
                                    textareaConfig: {
                                        emptyText: '可选值与所选PMVT/MMVT的PCS绑定!',
                                    },
                                    getCurrentData: function () {
                                        var result = '';
                                        if (mvtId) {
                                            var url = adminPath + `api/pagecontentpreprocess/${mvtId}/pageContentSchema`

                                            result = controller.getQuery(url);
                                        }
                                        return result;
                                    }
                                },
                                operator: {
                                    xtype: 'combo',
                                    name: 'operator',
                                    itemId: 'operator',
                                    valueField: 'value',
                                    displayField: 'display',
                                    editable: false,
                                    value: 'update',
                                    fieldLabel: i18n.getKey('operator'),
                                    store: Ext.create('Ext.data.Store', {
                                        fields: ['value', 'display'],
                                        data: [{
                                            value: 'add',
                                            display: i18n.getKey('add')
                                        }, {
                                            value: 'insert',
                                            display: i18n.getKey('insert'),
                                        }, {
                                            value: 'delete',
                                            display: i18n.getKey('delete')
                                        }, {
                                            value: 'update',
                                            display: i18n.getKey('replace')
                                        },],
                                    }),
                                    listeners: {
                                        change: function (combo, newValue, oldValue) {
                                            var fieldName = combo.ownerCt.getComponent('fieldName');
                                            var fieldValue = combo.ownerCt.getComponent('fieldValue');
                                            if (newValue == 'delete') {
                                                fieldName.hide();
                                                fieldName.setDisabled(true);
                                                fieldValue.hide();
                                                fieldValue.setDisabled(true);
                                            } else if (newValue == 'add') {
                                                fieldName.show();
                                                fieldName.setDisabled(false);
                                                fieldValue.show();
                                                fieldValue.setDisabled(false);
                                            } else if (newValue == 'insert') {
                                                fieldName.hide();
                                                fieldName.setDisabled(true);
                                                fieldValue.show();
                                                fieldValue.setDisabled(false);
                                            } else if (newValue == 'update') {
                                                fieldName.hide();
                                                fieldName.setDisabled(true);
                                                fieldValue.show();
                                                fieldValue.setDisabled(false);
                                            }
                                        }
                                    }
                                },
                                fieldName: {
                                    xtype: 'textfield',
                                    name: 'fieldName',
                                    itemId: 'fieldName',
                                    hidden: true,
                                    disabled: true,
                                    fieldLabel: i18n.getKey('attribute') + i18n.getKey('name'),
                                },
                                fieldValue: {
                                    xtype: 'textfield',
                                    name: 'fieldValue',
                                    itemId: 'fieldValue',
                                    fieldLabel: i18n.getKey('attribute') + i18n.getKey('value'),
                                },
                                isAppend: {
                                    xtype: 'booleancombo',
                                    name: 'isAppend',
                                    itemId: 'isAppend',
                                    fieldLabel: i18n.getKey('isAppend'),
                                },
                            },
                            // 每个选项需要显示的组件
                            comboGather: {
                                'com.qpp.cgp.domain.image.generate.PcTagOperator': {
                                    items: ['id', 'tags'],
                                },
                                'com.qpp.cgp.domain.image.generate.JsonFilterOperator': {
                                    items: ['id', 'selector', 'operator', 'fieldName', 'fieldValue'],
                                }
                            },
                            diySetValue: function () {
                                var me = this,
                                    items = me.items.items,
                                    clazzComp = me.getComponent('clazz');

                                JSSetLoading(true);
                                setTimeout(() => {
                                    clazzComp.setValue(data['clazz']);
                                    delete data.clazz;

                                    items.forEach(item => {
                                        var {name} = item;

                                        if (data[name]) {
                                            item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                                        }
                                    });
                                    JSSetLoading(false);
                                }, 500)
                            }
                        },
                    ],
                    listeners: {
                        afterrender: function (comp) {
                            data && comp.diySetValue(data);
                        }
                    }
                },
            ],
            bbar: {
                xtype: 'bottomtoolbar',
                saveBtnCfg: {
                    handler: function (btn) {
                        var win = btn.ownerCt.ownerCt,
                            form = win.getComponent('form'),
                            formData = form.diyGetValue();

                        if (form.isValid()) {
                            console.log(formData);
                            // win.close();
                            callBack && callBack(formData, win);
                        }
                    }
                }
            },
        }).show();
    },

    getSetStoreDataId: function (data) {
        var result = [];
        if (data) {
            data?.forEach(item => {
                item['id'] = JSGetUUID();
                result.push(item);
            })
        }
        return result;
    },

    checkFieldUnique: function (array, object, field) {
        return !array.some(item => item[field] === object[field]);
    }
})