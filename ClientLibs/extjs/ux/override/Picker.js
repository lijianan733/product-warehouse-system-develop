/**
 * Created by nan on 2019/12/19.
 * 为所有的有下拉的picker的组件添加可以配置重置按钮
 * onTrigger1Click自定义的重置逻辑
 * onTrigger2Click自定义的下拉逻辑
 */
Ext.define('Ext.ux.override.Picker', {
    override: 'Ext.form.field.Picker',
    haveReset: false,
    gotoConfigHandler: null,
    constructor: function (config) {
        var me = this;
        var haveReset = me.haveReset;
        var gotoConfigHandler = me.gotoConfigHandler;
        if (!Ext.isEmpty(config.haveReset)) {
            haveReset = config.haveReset;
        }
        if (!Ext.isEmpty(config.gotoConfigHandler)) {
            gotoConfigHandler = config.gotoConfigHandler;
        }
        //有重置,无跳转
        if (haveReset && Ext.isEmpty(gotoConfigHandler)) {
            Ext.Object.merge(config, {
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-arrow-trigger',
                onTrigger1Click: config.onTrigger1Click || function () {
                    //没法直接使用setValue来设置,各个组件的setValue不同
                    //把默认的数据设置为null
                    me.originalValue = null;
                    this.reset();
                },
                onTrigger2Click: config.onTrigger2Click || function () {
                    this.onTriggerClick()
                }
            })
        }
        //有跳转,无重置
        else if (gotoConfigHandler && haveReset == false) {
            Ext.Object.merge(config, {
                trigger1Cls: 'x-form-cog_go-trigger',
                trigger2Cls: 'x-form-arrow-trigger',
                onTrigger1Click: function (event) {
                    var me = this;
                    var displayValue = me.getDisplayValue();
                    if (displayValue) {
                        gotoConfigHandler.bind(me)(event);
                    }
                },
                onTrigger2Click: config.onTrigger2Click || function () {
                    this.onTriggerClick()
                }
            })
        }
        //有跳转,有重置
        else if (gotoConfigHandler && haveReset == true) {
            Ext.Object.merge(config, {
                trigger1Cls: 'x-form-clear-trigger',
                trigger2Cls: 'x-form-cog_go-trigger',
                trigger3Cls: 'x-form-arrow-trigger',
                onTrigger1Click: config.onTrigger1Click || function () {
                    me.originalValue = null;
                    this.reset();
                },
                onTrigger2Click: function (event) {
                    var me = this;
                    var displayValue = me.getDisplayValue();
                    if (displayValue) {
                        gotoConfigHandler.bind(me)(event);
                    }
                },
                onTrigger3Click: config.onTrigger3Click || function () {
                    this.onTriggerClick()
                }
            })
        }
        me.callParent(arguments);
    }
})

