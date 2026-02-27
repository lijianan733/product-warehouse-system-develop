/**
 * @Description:
 * @author nan
 * @date 2024/4/2
 */

Ext.define('CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.SelectSourceAndAimConfigPanel', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.select_source_and_aim_config_panel',
    layout: 'vbox',
    autoScroll: true,
    title: i18n.getKey('选择'),
    diyGetValue: function () {
        var me = this,
            result = {},
            items = me.items.items

        items.forEach(item => {
            const {name} = item,
                value = item.diyGetValue ? item.diyGetValue() : item.getValue();
            result[name] = value;
        })
        return result;
    },
    getConfigList: function (url) {
        var data = [];
        JSAjaxRequest(url, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    data = responseText?.data?.content || responseText?.data;
                }
            }
        }, false);
        return data;
    },
    getLaterSelected: function (productId, bomId, type) {
        var result = null;
        var productConfigUrl = adminPath + `api/${type}/versioned/status?productId=${productId}&bomId=${bomId}`;
        JSAjaxRequest(productConfigUrl, 'GET', false, null, null, function (require, success, response) {
            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    result = responseText?.data?.content || responseText?.data;
                }
            }
        }, false);
        return result ? result['id'] : null;
    },
    createProductConfigItem: function (target) {
        var me = this;
        var statusGather = {
            1: JSCreateFont('grey', true, '草稿'),
            2: JSCreateFont('#cf4c35', true, '测试'),
            3: JSCreateFont('green', true, '上线'),
        };
        //启用的配置项
        var itemsGather = [
            /*       'productConfigImpositionId',
                   'productConfigDesignId',
                   'productConfigMappingId',*/
            'productViewConfigId'
        ];
        //url
        var typeGather = {
            productConfigImpositionId: {
                partUrl: 'api/productConfigImpositions/bomConfigIds',
                lastUrl: 'productConfigImpositions',
            },
            productConfigDesignId: {
                partUrl: 'api/productConfigDesigns/bomConfigIds',
                lastUrl: 'productConfigDesigns',
            },
            productConfigMappingId: {
                partUrl: 'api/productConfigMappings/bomConfigIds',
                lastUrl: 'productConfigMappings',
            },
            productViewConfigId: {
                partUrl: 'api/productConfigViews/bomConfigIds',
                lastUrl: 'productConfigViews',
            },
        };
        var result = [];
        // 渲染选项列
        itemsGather.forEach(item => {
            var type = typeGather[item],
                title = item,
                checkBoxGroupItem = [],
                {partUrl, lastUrl} = type,
                url = adminPath + partUrl + `?bomConfigIds=${target.bomId}`;
            //获取配置列表
            var configList = me.getConfigList(url);
            //获取上线配置id
            var laterId = me.getLaterSelected(target.productId, target.bomId, lastUrl);
            if (configList?.length) {
                // 循环渲染多个多选选项
                configList.forEach(dataItem => {
                    const {id, status, configValue, configVersion} = dataItem,
                        description = configValue ? `(${configValue})` : '',
                        statusText = statusGather[status];
                    checkBoxGroupItem.push({
                        boxLabel: `版本${configVersion}<${id}>${description || ''} ${statusText}`,
                        name: 'configId',
                        inputValue: id,
                        checked: +laterId === +id
                    });
                });
            }
            result.push({
                xtype: 'radiogroup',
                layout: {
                    type: 'table',
                    columns: 2
                },
                allowBlank: false,
                margin: 20,
                width: '100%',
                defaults: {
                    margin: '0 40 0 20',
                },
                name: item,
                itemId: item,
                fieldLabel: i18n.getKey(title),
                items: checkBoxGroupItem,
            });
        })
        return {
            xtype: 'uxfieldset',
            layout: 'vbox',
            width: '100%',
            collapsible: true,
            flex: 1,
            maxHeight: 500,
            autoScroll: true,
            legendItemConfig: {
                disabledBtn: {
                    hidden: true,
                    disabled: false,
                    isUsable: true,//初始化时，是否是禁用

                },
                deleteBtn: {
                    hidden: true,
                    disabled: false
                }
            },
            items: result,
            /**
             * {
             *     "source": {
             *         "productViewConfigId": {
             *             "configId": 62619470
             *         }
             *     },
             *     "target": {
             *         "productViewConfigId": {
             *             "configId": 63405599
             *         }
             *     }
             * }
             * @returns {{}}
             */
            diyGetValue: function () {
                var me = this,
                    result = {};
                var items = me.items.items;
                items.forEach(item => {
                    const value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                    result[item.name] = value;
                });
                return result;
            },
        };
    },
    buildFormItem: function (target, source) {
        var me = this;
        me.suspendLayouts();
        me.removeAll();
        me.add([
            Ext.Object.merge(me.createProductConfigItem(target), {
                name: 'source',
                itemId: 'source',
                margin: '5 0 5 0',
                title: '<font color="green" style="display: flex;font-weight: bold;width: 180px">子产品的ViewConfig</font>'
            }),
            Ext.Object.merge(me.createProductConfigItem(source), {
                name: 'target',
                itemId: 'target',
                margin: '5 0 -25 0',
                title: '<font color="green" style="display: flex;font-weight: bold;width: 160px">当前产品的ViewConfig</font>'
            }),
        ]);
        me.resumeLayouts();
        me.doLayout();
    },
    initComponent: function () {
        var me = this;
        me.items = [];
        me.callParent();
    }
})
