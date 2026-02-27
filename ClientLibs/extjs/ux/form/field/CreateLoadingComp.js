/**
 * @author xiu
 * @date 2025/3/7
 */
Ext.define('Ext.ux.form.field.CreateLoadingComp', {
    extend: 'Ext.form.FieldContainer',
    alias: 'widget.createLoadingComp',
    disabled: false,
    hidden: true,
    width: 200,
    layout: 'hbox',
    isCancelled: false, // 添加一个取消标志
    getAsyncTestResult: function (url, Msg, startCallBack, finishedCallBack, failedCallBack) {
        var controller = this;

        JSAjaxRequest(url, 'POST', false, false, Msg, function (require, success, response) {
            if (controller.isCancelled) return; // 如果已取消，则退出

            if (success) {
                var responseText = Ext.JSON.decode(response.responseText);
                if (responseText.success) {
                    var {
                        status,
                        results,
                        errorMessage
                    } = responseText.data;

                    var statusGather = {
                        FINISHED: function () {
                            finishedCallBack && finishedCallBack(results);
                            startCallBack(false);
                        },
                        FAILED: function () {
                            failedCallBack && failedCallBack(errorMessage);
                            Ext.Msg.alert('提示', errorMessage);
                            startCallBack(false);
                        },
                        RUNNING: function () {
                            setTimeout(() => {
                                if (!controller.isCancelled) { // 检查是否已取消
                                    controller.getAsyncTestResult(url, false, startCallBack, finishedCallBack, failedCallBack);
                                }
                            }, 10000);
                        },
                    }

                    startCallBack(true);
                    statusGather[status]();
                }
            }
        }, false);
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'progressbar',
                width: 160,
                animate: true,
                itemId: 'progressBar',
                listeners: {
                    afterrender: function (progressBar) {
                        progressBar.wait({
                            interval: 100, // 滚动间隔时间，单位为毫秒
                            increment: 30, // 每次滚动的增量
                            text: '生成中...', // 进度条显示的文本
                            scope: this,
                            fn: function () {
                                // 当进度条滚动完成时，重新开始滚动
                                progressBar.updateProgress(0);
                                progressBar.wait({
                                    interval: 100,
                                    increment: 30,
                                    text: '拉取中...',
                                    scope: this,
                                    fn: arguments.callee // 递归调用自身，实现循环滚动
                                });
                            }
                        });
                    }
                }
            },
            {
                xtype: 'button',
                tooltip: `取消生成请求`,
                text: JSCreateFont('blue', false, '取消', 12, true, true),
                itemId: 'cancel',
                componentCls: "btnOnlyIcon",
                ui: 'default-toolbar-small',
                handler: function (btn) {
                    var fieldcontainer = btn.ownerCt,
                        tools = fieldcontainer.ownerCt,
                        resultBtn = tools.getComponent('resultBtn');

                    Ext.Msg.confirm('提示', '是否取消当前生成请求？', function (selector) {
                        if (selector === 'yes') {
                            fieldcontainer.setVisible(false);
                            resultBtn.setDisabled(false);
                            me.isCancelled = true;
                        }
                    })
                }
            },
            {
                xtype: 'button',
                tooltip: `错误信息`,
                text: JSCreateFont('blue', false, '错误信息', 12, true, true),
                itemId: 'errorInfo',
                componentCls: "btnOnlyIcon",
                ui: 'default-toolbar-small',
                hidden: true,
                errorInfo: '',
                handler: function (btn) {
                    Ext.Msg.alert('错误信息', btn.errorInfo);
                },
                listeners: {
                    show: function (btn) {
                        var fieldcontainer = btn.ownerCt,
                            tools = fieldcontainer.ownerCt,
                            resultBtn = tools.getComponent('resultBtn'),
                            progressBar = tools.getComponent('progressBar'),
                            cancel = tools.getComponent('cancel');
                        
                        cancel.setVisible(false);
                        progressBar.setVisible(false);
                        resultBtn.setDisabled(false);
                    }
                }
            }
        ]
        me.callParent();
    }
})