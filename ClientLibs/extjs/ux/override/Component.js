/**
 * Created by nan on 2018/12/6.
 */
Ext.define('Ext.ux.override.Component', {
    override: 'Ext.Component',
    constructor: function (config) {
        var me = this;
        try {
            var me = this;
            config = config || {};
            if (config.initialConfig) {


                if (config.isAction) {
                    me.baseAction = config;
                }
                config = config.initialConfig;

            } else if (config.tagName || config.dom || Ext.isString(config)) {

                config = {
                    applyTo: config,
                    id: config.id || config
                };
            }
            me.callParent([config]);
            if (me.baseAction) {
                me.baseAction.addComponent(me);
            }
        } catch (e) {
            if (e instanceof Error) {
                e.componentStack = e.componentStack || [];
                e.instanceNameStack = e.instanceNameStack || [];
                e.componentStack.push(this.$className);
                e.instanceNameStack.push(config.instanceName ? config.instanceName : this.$className);
                JSCaptureBreadcrumb(
                    '创建' + (config.instanceName ? config.instanceName : this.$className),
                    'create',
                    {
                        'message': '创建' + (config.instanceName ? config.instanceName : this.$className) + '报错'
                    }
                );
                throw e;
            } else {//字符串
                if (e == 'token无效') {
                    //这报错不处理
                } else {
                    JSCaptureMessage(
                        e,
                        'operation',
                        {
                            'message': e
                        }
                    );
                }
            }
        }
        if (top.Ext.logEventName) {
            var old3 = me.fireEvent;
            me.fireEvent = function (...args) {
                // 在函数体前执行你的前缀操作
                var name = args[0];
                console.log(name);
                old3.apply(this, args);
            }
        }
    }
});
