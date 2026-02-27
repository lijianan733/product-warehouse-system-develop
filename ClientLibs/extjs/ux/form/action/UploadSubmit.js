Ext.define('Ext.ux.form.action.UploadSubmit', {
    extend: 'Ext.form.action.Action',
    alias: 'formaction.uploadsubmit',

    type: 'submit',

    doSubmit: function () {
        var me = this,
            ajaxOptions = Ext.apply(me.createCallback(), {
                url: me.getUrl(),
                method: me.getMethod(),
                headers: me.headers
            }),
            form = me.form,
            jsonSubmit = me.jsonSubmit || form.jsonSubmit,
            paramsProp = jsonSubmit ? 'jsonData' : 'params',
            formEl, formInfo;



        if (form.hasUpload()) {
            formInfo = me.buildForm();

            me.uploadByJqueryForm(formInfo);

            ajaxOptions.form = formInfo.formEl;
            ajaxOptions.isUpload = true;

        } else {
            ajaxOptions[paramsProp] = me.getParams(jsonSubmit);
        }

        Ext.Ajax.request(ajaxOptions);
        if (formInfo) {
            me.cleanup(formInfo);
        }
    },

    uploadByJqueryForm: function () {
        var me = this;
        if (Ext.ux.util.uploadByJqueryForm) {
            forInfo.formEL.id = 'uploadform';
            Ext.ux.util.uploadByJqueryForm('uploadform', me.success, me.failure);
            return;
        }
    }

});