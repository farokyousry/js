 document.addEventListener('DOMContentLoaded', () => {
            const modal = document.getElementById('planModal');
            const detailBtns = document.querySelectorAll('.btn-details');
            const closeBtns = document.querySelectorAll('[data-close="1"]');

            const openModal = (btn) => {
                const title = btn.getAttribute('data-plan-title');
                const price = btn.getAttribute('data-plan-price');
                const desc = btn.getAttribute('data-plan-desc');
                const featuresRaw = btn.getAttribute('data-plan-features');
                const warranty = btn.getAttribute('data-plan-warranty');
                const url = btn.getAttribute('data-plan-url');

                document.getElementById('planModalTitle').textContent = title;
                document.getElementById('planModalPrice').textContent = price;
                document.getElementById('planModalDesc').textContent = desc;
                
                const warrantyBadge = document.getElementById('planModalWarranty');
                if (warranty && warranty !== 'لا ينطبق') {
                    warrantyBadge.style.display = 'inline-block';
                    warrantyBadge.textContent = "الضمان: " + warranty;
                } else {
                    warrantyBadge.style.display = 'none';
                }
                
                const featuresList = document.getElementById('planModalFeatures');
                featuresList.innerHTML = ''; 
                if(featuresRaw) {
                    const features = featuresRaw.split('|');
                    features.forEach(f => {
                        if(f.trim() !== "") {
                            const li = document.createElement('li');
                            li.innerHTML = `<span>•</span> <span>${f.trim()}</span>`;
                            featuresList.appendChild(li);
                        }
                    });
                }

                document.getElementById('planModalActivateBtn').href = url;
                modal.classList.add('active');
            };

            const closeModal = () => {
                modal.classList.remove('active');
            };

            detailBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    openModal(btn);
                });
            });

            closeBtns.forEach(btn => {
                btn.addEventListener('click', closeModal);
            });

            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal.classList.contains('active')) {
                    closeModal();
                }
            });
        });
