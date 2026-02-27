/**
 * @author xiu
 * @date 2023/12/8
 */
Ext.Loader.syncRequire([
    'CGP.productattributeversion.store.ProductAttributeVersionStore',
    'CGP.product.view.productconfig.productbomconfig.store.ProductBomConfigStore',
    'CGP.product.view.productcopy.view.ResultPage',
    'CGP.product.view.productcopy.view.CopyProduct',
    'CGP.product.view.productcopy.view.SelectBomVersions',
    'CGP.product.view.productcopy.view.SelectProductConfigVersions',

])
Ext.define('CGP.product.view.productcopy.view.MainProductCopy', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.main_product_copy',
    layout: 'fit',
    autoScroll: true,
    isPreviousStep: false,
    setShowCountForm: function (formGather, stepCount) {
        const panel = this;
        formGather.forEach(item => {
            const form = panel.getComponent(item);
            form.setVisible(false);
        })

        const showForm = panel.getComponent(formGather[stepCount]);
        showForm.setVisible(true);
    },
    setShowBtn: function (btn, stepCount) {
        const tools = btn.ownerCt,
            submit = tools.getComponent('submit'),
            nextStep = tools.getComponent('nextStep'),
            previousStep = tools.getComponent('previousStep'),
            showStepCount = tools.getComponent('showStepCount'),
            stepCountGather = {
                0: function () {
                    submit.setVisible(false);
                    nextStep.setVisible(true);
                    previousStep.setVisible(false);
                },
                1: function () {
                    submit.setVisible(false);
                    nextStep.setVisible(true);
                    previousStep.setVisible(true);
                },
                2: function () {
                    submit.setVisible(true);
                    nextStep.setVisible(false);
                    previousStep.setVisible(true);
                },
            }

        stepCountGather[stepCount]();
        showStepCount.diySetValue(stepCount, 3);
    },
    setShowBtnV2: function (btn, stepCount, bomId) {
        const tools = btn.ownerCt,
            submit = tools.getComponent('submit'),
            nextStep = tools.getComponent('nextStep'),
            previousStep = tools.getComponent('previousStep'),
            showStepCount = tools.getComponent('showStepCount'),
            isPreviousStepShow = !bomId,
            newStepCount = bomId ? stepCount - 2 : stepCount - 1,
            upLine = bomId ? 1 : 2,
            stepCountGather = {
                0: function () {

                },
                1: function () {
                    submit.setVisible(false);
                    nextStep.setVisible(true);
                    previousStep.setVisible(false);
                },
                2: function () {
                    submit.setVisible(true);
                    nextStep.setVisible(false);
                    previousStep.setVisible(isPreviousStepShow);
                },
            }

        stepCountGather[stepCount]();
        showStepCount.diySetValue(newStepCount, upLine);
    },
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.view.productcopy.controller.Controller'),
            defaults = Ext.create('CGP.product.view.productcopy.defaults.ProductcopyDefaults'),
            statusGather = {
                1: JSCreateFont('grey', true, '草稿'),
                2: JSCreateFont('#cf4c35', true, '测试'),
                3: JSCreateFont('green', true, '上线'),
            },
            {config, test} = defaults,
            {
                name,
                isSku,
                bomId,
                websiteId,
                productId,
                stepCount,
                bomConfigData,
                versionProductAttributeId,
            } = config;

        isSku = isSku === 'true';

        me.tbar = [
            {
                xtype: 'button',
                itemId: 'previousStep',
                iconCls: 'icon_previous_step',
                text: i18n.getKey('上一步'),
                hidden: stepCount === 0,
                handler: function (btn) {
                    stepCount -= 1;
                    me.isPreviousStep = true;

                    var panel = btn.ownerCt.ownerCt,
                        formGather = ['copyProduct', 'selectBomVersions', 'selectProductConfigVersions'];

                    panel.setShowCountForm(formGather, stepCount);
                    versionProductAttributeId ? panel.setShowBtnV2(btn, stepCount, bomId) : panel.setShowBtn(btn, stepCount);
                }
            },
            {
                xtype: 'button',
                itemId: 'nextStep',
                iconCls: 'icon_next_step',
                text: i18n.getKey('下一步'),
                handler: function (btn) {
                    me.isPreviousStep = false;

                    var panel = btn.ownerCt.ownerCt,
                        formGather = ['copyProduct', 'selectBomVersions', 'selectProductConfigVersions'],
                        form = panel.getComponent(formGather[stepCount]);

                    if (form.isValid()) {
                        stepCount += 1;
                        panel.setShowCountForm(formGather, stepCount);
                        versionProductAttributeId ? panel.setShowBtnV2(btn, stepCount, bomId) : panel.setShowBtn(btn, stepCount);
                    }
                }
            },
            {
                xtype: 'button',
                itemId: 'submit',
                iconCls: 'icon_save',
                text: i18n.getKey('确认'),
                hidden: stepCount === 0,
                width: 80,
                getType: 'ALL',
                handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt,
                        tools = btn.ownerCt,
                        submitCreate = tools.getComponent('submitCreate'),
                        previousStep = tools.getComponent('previousStep'),
                        {getType} = btn,
                        formGather = ['copyProduct', 'selectBomVersions', 'selectProductConfigVersions'],
                        form = panel.getComponent(formGather[stepCount]), //当前页
                        resultPage = panel.getComponent('resultPage'),
                        value = form.diyGetValue(),
                        showGather = [resultPage, submitCreate],
                        hideGather = [btn, previousStep];

                    if (form.isValid()) {
                        function changeValueType(result) {
                            result.websiteId = websiteId;
                            result.productId = +result.productId;
                            if (result.versionedProductAttributeId) {
                                result.versionedProductAttributeId = +result.versionedProductAttributeId;
                            } else {
                                delete result.versionedProductAttributeId;
                            }
                            return result;
                        }

                        const getTypeGather = {
                                ALL: function () {
                                    form.setVisible(false);
                                    return value;
                                },
                                ATTRIBUTE_VERSION: function () {
                                    var result = {};

                                    formGather.forEach(item => {
                                        const formItem = panel.getComponent(item),
                                            value = formItem.diyGetValue ? formItem.diyGetValue() : formItem.getValue();
                                        result = Ext.Object.merge(result, value);
                                        formItem.setVisible(false);
                                    })
                                    return result;
                                }
                            },
                            result = changeValueType(getTypeGather[getType]());

                        showGather.forEach(item => item.setVisible(true));
                        hideGather.forEach(item => item.setVisible(false));
                        resultPage.diySetValue(result);
                    }
                }
            },
            {
                xtype: 'fieldcontainer',
                itemId: 'submitCreate',
                hidden: true,
                layout: 'hbox',
                defaults: {
                    ui: 'default-toolbar-small',
                    margin: '0 10 0 5',
                },
                items: [
                    {
                        xtype: 'button',
                        itemId: 'previousStep',
                        iconCls: 'icon_previous_step',
                        text: i18n.getKey('上一步'),
                        handler: function (btn) {
                            me.isPreviousStep = true;

                            var panel = btn.ownerCt.ownerCt.ownerCt,
                                tools = btn.ownerCt.ownerCt,
                                submit = tools.getComponent('submit'),
                                previousStep = tools.getComponent('previousStep'),
                                submitCreate = btn.ownerCt,
                                formGather = ['copyProduct', 'selectBomVersions', 'selectProductConfigVersions'],
                                showForm = panel.getComponent(formGather[stepCount]),
                                hideForm = panel.getComponent('resultPage'),
                                showGather = [submit, showForm],
                                hideGather = [submitCreate, hideForm];

                            // 如果是进行到第一步之后的 就渲染上一步功能出来
                            (stepCount > 1) && showGather.push(previousStep);
                            showGather.forEach(item => item.setVisible(true));
                            hideGather.forEach(item => item.setVisible(false));

                            bomId && previousStep.setVisible(false);
                        }
                    },
                    {
                        xtype: 'button',
                        itemId: 'submitCreate',
                        iconCls: 'icon_save',
                        text: i18n.getKey('确认生成'),
                        width: 80,
                        handler: function (btn) {
                            var panel = btn.ownerCt.ownerCt.ownerCt,
                                form = panel.getComponent('resultPage'),
                                isCreateNewMaterial = JSGetQueryString('createNewMaterial') === 'true',
                                result = form.diyGetValue();

                            if (form.isValid()) {
                                if (versionProductAttributeId) {  // 属性版本复制
                                    delete result.strategyInfo;
                                    delete result.productInfo;
                                    result.impressionCopy = true

                                    if (bomId) { //复制bom相关配置
                                        const url = adminPath + 'api/versionProductAttributes/copy/bomId' +
                                            '?productId=' + productId +
                                            '&bomId=' + bomId +
                                            '&versionProductAttributeId=' + versionProductAttributeId;

                                        result.createNewMaterial = isCreateNewMaterial;
                                        controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                            if (success) {
                                                var responseText = Ext.JSON.decode(response.responseText);
                                                if (responseText.success) {
                                                    controller.copyBackCall(productId, versionProductAttributeId);
                                                    me.ownerCt.close();
                                                }
                                            }
                                        })
                                    } else { // 属性版本复制
                                        const url = adminPath + 'api/versionProductAttributes/generate' +
                                                '?productId=' + productId +
                                                '&versionProductAttributeId=' + versionProductAttributeId,
                                            productUrl = adminPath + 'api/products/list' +
                                                '?page=1&start=0&limit=25' +
                                                `&filter=[{"name":"id","value":${productId},"type":"number"}]`,
                                            productData = controller.getQuery(productUrl)[0],
                                            mainCategoryId = productData?.mainCategory?.id;

                                        controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                            if (success) {
                                                var responseText = Ext.JSON.decode(response.responseText);
                                                if (responseText.success) {
                                                    JSOpen({
                                                        id: 'manageAttributeVersion',
                                                        url: path + "partials/productattributeversion/main.html" +
                                                            "?productId=" + productId +
                                                            '&mainCategoryId=' + mainCategoryId,
                                                        title: i18n.getKey('属性版本'),
                                                        refresh: true
                                                    });
                                                    me.ownerCt.close();
                                                }
                                            }
                                        })
                                    }
                                } else { // 产品复制
                                    const url = adminPath + `api/products/${result.productId}/copy/v2`;

                                    controller.asyncEditQuery(url, result, false, function (require, success, response) {
                                        if (success) {
                                            var responseText = Ext.JSON.decode(response.responseText);
                                            if (responseText.success) {
                                                const {id, name} = responseText.data;
                                                Ext.create('Ext.window.Window', {
                                                    title: i18n.getKey('提示'),
                                                    width: 500,
                                                    height: 200,
                                                    layout: {
                                                        type: 'vbox',
                                                        align: 'center',
                                                        pack: 'center'
                                                    },
                                                    items: [
                                                        {
                                                            xtype: 'displayfield',
                                                            value: `复制成功!   产品编号: ${id}   产品名称: ${name}`
                                                        },
                                                        {
                                                            xtype: 'atag_displayfield',
                                                            value: '<a href="#" style="color: #551aa9">查看</a>',
                                                            clickHandler: function () {
                                                                JSOpen({
                                                                    id: 'productpage',
                                                                    url: path + 'partials/product/product.html?id=' + id,
                                                                    title: i18n.getKey('product'),
                                                                    refresh: true
                                                                });
                                                            },
                                                        }
                                                    ]
                                                }).show();
                                            }
                                        }
                                    }, true)
                                }
                            }
                        }
                    },
                    {
                        xtype: 'displayfield',
                        labelWidth: 35,
                        value: JSCreateFont('green', true, '(总览已填写数据)')
                    },
                ],
                listeners: {
                    show: function (comp) {
                        const toolbar = comp.ownerCt,
                            showStepCount = toolbar.getComponent('showStepCount');
                        showStepCount.setVisible(false);
                    },
                    hide: function (comp) {
                        const toolbar = comp.ownerCt,
                            showStepCount = toolbar.getComponent('showStepCount');
                        showStepCount.setVisible(true);
                    }
                }
            },
            {
                xtype: 'displayfield',
                itemId: 'showStepCount',
                diySetValue: function (data, upLine) {
                    const me = this;
                    me.setValue(JSCreateFont('green', true, `${data + 1}/${upLine}`));
                },
                listeners: {
                    afterrender: function (comp) {
                        comp.diySetValue(stepCount);
                    }
                }
            }
        ];

        me.items = [
            {
                xtype: 'copy_product',
                name: 'copyProduct',
                itemId: 'copyProduct',
                controller: controller,
                params: {
                    name,
                    isSku,
                    productId,
                    versionProductAttributeId
                },
            },
            {
                xtype: 'select_bom_versions',
                name: 'selectBomVersions',
                itemId: 'selectBomVersions',
                controller: controller,
                hidden: true,
                params: {
                    productId,
                    statusGather,
                    bomConfigData,
                    versionProductAttributeId
                },
            },
            {
                xtype: 'select_product_config_versions',
                name: 'selectProductConfigVersions',
                itemId: 'selectProductConfigVersions',
                hidden: true,
                controller: controller,
                params: {
                    productId,
                    statusGather,
                }
            },
            {
                xtype: 'result_page',
                name: 'resultPage',
                itemId: 'resultPage',
                hidden: true,
                controller: controller,
                params: {
                    statusGather,
                    versionProductAttributeId
                }
            },
        ];
        me.callParent();
        me.on('afterrender', function (comp) {
            const toolbar = comp.getDockedItems('toolbar[dock="top"]')[0],
                nextStep = toolbar.getComponent('nextStep'),
                previousStep = toolbar.getComponent('previousStep'),
                copy_product = comp.getComponent('copyProduct'),
                select_bom_versions = comp.getComponent('selectBomVersions');

            // 如果是复制属性版本的时候
            if (versionProductAttributeId) {
                copy_product.setVisible(false);
                JSSetLoading(true);
                setTimeout(() => {
                    JSSetLoading(false);
                    nextStep.handler(nextStep);
                    select_bom_versions.setVisible(true);

                    // 如果是复制bom相关配置的时候
                    if (bomId) {
                        copy_product.setVisible(false);
                        JSSetLoading(true);
                        setTimeout(() => {
                            JSSetLoading(false);
                            select_bom_versions.setVisible(true);
                            select_bom_versions.selectBom(+bomId);
                            nextStep.handler(nextStep);
                        }, 1000);
                    }
                }, 2000);
            }
        })
    },
})